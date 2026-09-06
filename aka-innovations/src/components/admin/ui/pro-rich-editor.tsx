"use client";

import React, { useRef, useState, useEffect } from "react";
import { 
  Bold, 
  Italic, 
  Underline, 
  Strikethrough, 
  AlignLeft, 
  AlignCenter, 
  AlignRight, 
  AlignJustify, 
  List, 
  ListOrdered, 
  Quote, 
  Image as ImageIcon, 
  Video as VideoIcon, 
  Link as LinkIcon, 
  Palette, 
  Highlighter, 
  Eye, 
  Edit3, 
  Undo, 
  Redo, 
  Type, 
  Code,
  Sparkles,
  Maximize2,
  Minimize2,
  Check
} from "lucide-react";

interface ProRichEditorProps {
  name: string;
  defaultValue?: string;
  minHeight?: string;
}

const PRESET_TEXT_COLORS = [
  "#0f172a", // Slate 900
  "#2563eb", // Blue 600
  "#059669", // Emerald 600
  "#dc2626", // Red 600
  "#7c3aed", // Purple 600
  "#d97706", // Amber 600
  "#ffffff", // White
];

const PRESET_BG_COLORS = [
  "transparent",
  "#fef08a", // Yellow 200
  "#a7f3d0", // Emerald 200
  "#bae6fd", // Sky 200
  "#fbcfe8", // Pink 200
  "#fed7aa", // Orange 200
  "#e9d5ff", // Purple 200
];

export function ProRichEditor({
  name,
  defaultValue = "",
  minHeight = "400px",
}: ProRichEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const [contentHtml, setContentHtml] = useState<string>(defaultValue);
  const [activeTab, setActiveTab] = useState<"edit" | "preview">("edit");
  const [isFullscreen, setIsFullscreen] = useState(false);
  
  // Dialog modal states
  const [showImageModal, setShowImageModal] = useState(false);
  const [imageSourceType, setImageSourceType] = useState<"file" | "url">("file");
  const [isUploading, setIsUploading] = useState(false);
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");
  const [imageAlign, setImageAlign] = useState<"center" | "left" | "right" | "full">("center");

  async function handleFileUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/upload", {
        method: "POST",
        body: formData,
      });

      const data = await res.json();
      if (res.ok && data.url) {
        setImageUrl(data.url);
      } else {
        alert(data.error || "Failed to upload file. Please try again.");
      }
    } catch (err) {
      console.error("Upload error:", err);
      alert("An error occurred while uploading file.");
    } finally {
      setIsUploading(false);
    }
  }

  const [showTextColorPicker, setShowTextColorPicker] = useState(false);
  const [showBgColorPicker, setShowBgColorPicker] = useState(false);

  const [showVideoModal, setShowVideoModal] = useState(false);
  const [videoUrl, setVideoUrl] = useState("");

  const [showLinkModal, setShowLinkModal] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");

  const savedRangeRef = useRef<Range | null>(null);

  // Save selection whenever user selects text or blurs editor
  function saveSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
      savedRangeRef.current = sel.getRangeAt(0);
    }
  }

  function restoreSelection() {
    if (savedRangeRef.current) {
      const sel = window.getSelection();
      if (sel) {
        sel.removeAllRanges();
        sel.addRange(savedRangeRef.current);
      }
    }
  }

  // Initialize editor content
  useEffect(() => {
    if (editorRef.current && activeTab === "edit") {
      if (editorRef.current.innerHTML !== contentHtml) {
        editorRef.current.innerHTML = contentHtml || "<p><br></p>";
      }
    }
  }, [activeTab]);

  function handleEditorChange() {
    if (editorRef.current) {
      setContentHtml(editorRef.current.innerHTML);
    }
    saveSelection();
  }

  function execCmd(command: string, value: string | undefined = undefined) {
    if (activeTab !== "edit") return;
    editorRef.current?.focus();
    restoreSelection();
    document.execCommand(command, false, value);
    saveSelection();
    handleEditorChange();
  }

  function insertBlockFormat(tag: string) {
    editorRef.current?.focus();
    restoreSelection();
    execCmd("formatBlock", `<${tag}>`);
  }

  function insertPhoto() {
    if (!imageUrl.trim()) return;
    let imgClass = "my-6 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-lg max-w-full";
    if (imageAlign === "center") imgClass += " mx-auto block";
    if (imageAlign === "left") imgClass += " sm:float-left sm:mr-6 sm:mb-4 block";
    if (imageAlign === "right") imgClass += " sm:float-right sm:ml-6 sm:mb-4 block";
    if (imageAlign === "full") imgClass += " w-full block";

    const html = `<figure class="${imgClass}">
      <img src="${imageUrl}" alt="${imageAlt || 'Article Photo'}" class="${imgClass}" />
      ${imageAlt ? `<figcaption class="text-center text-xs text-slate-500 mt-2 font-mono">${imageAlt}</figcaption>` : ''}
    </figure><p><br></p>`;

    editorRef.current?.focus();
    restoreSelection();

    // Try execCommand first, fallback to direct DOM insertion if selection was lost
    const inserted = document.execCommand("insertHTML", false, html);
    if (!inserted && editorRef.current) {
      const tempDiv = document.createElement("div");
      tempDiv.innerHTML = html;
      while (tempDiv.firstChild) {
        editorRef.current.appendChild(tempDiv.firstChild);
      }
    }

    handleEditorChange();
    setImageUrl("");
    setImageAlt("");
    setShowImageModal(false);
  }

  function insertVideo() {
    if (!videoUrl.trim()) return;
    let embedHtml = "";
    
    // YouTube
    const ytMatch = videoUrl.match(/(?:youtu\.be\/|youtube\.com\/(?:embed\/|v\/|watch\?v=|watch\?.+&v=))([\w-]{11})/);
    if (ytMatch && ytMatch[1]) {
      embedHtml = `<div class="my-8 aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <iframe src="https://www.youtube.com/embed/${ytMatch[1]}" class="w-full h-full" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
      </div><p><br></p>`;
    } 
    // Vimeo
    else if (videoUrl.includes("vimeo.com")) {
      const vmMatch = videoUrl.match(/vimeo\.com\/(?:video\/)?(\d+)/);
      const vmId = vmMatch ? vmMatch[1] : "";
      embedHtml = `<div class="my-8 aspect-video w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <iframe src="https://player.vimeo.com/video/${vmId}" class="w-full h-full" allowfullscreen></iframe>
      </div><p><br></p>`;
    }
    // Direct MP4 / HTML5 Video
    else {
      embedHtml = `<div class="my-8 w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 shadow-xl">
        <video controls class="w-full h-auto rounded-2xl" src="${videoUrl}"></video>
      </div><p><br></p>`;
    }

    execCmd("insertHTML", embedHtml);
    setVideoUrl("");
    setShowVideoModal(false);
  }

  function insertCustomLink() {
    if (!linkUrl.trim()) return;
    execCmd("createLink", linkUrl);
    setLinkUrl("");
    setShowLinkModal(false);
  }

  const btnClass = "p-1.5 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors flex items-center justify-center";

  return (
    <div
      className={
        isFullscreen
          ? "fixed inset-0 z-50 flex flex-col bg-white dark:bg-[#0c1424] overflow-hidden"
          : "w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0c1424] overflow-hidden shadow-sm"
      }
    >
      
      {/* Hidden input for HTML form submission */}
      <input type="hidden" name={name} value={contentHtml} />

      {/* Editor Header Toolbar & Tabs */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-[#07111f]">
        
        {/* Editor Controls */}
        <div className="flex flex-wrap items-center gap-1">
          {/* Format Block Select */}
          <select
            onChange={(e) => insertBlockFormat(e.target.value)}
            className="h-8 px-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs font-semibold text-slate-800 dark:text-slate-200 outline-none"
            title="Paragraph / Heading Style"
          >
            <option value="p">Paragraph</option>
            <option value="h1">Heading 1</option>
            <option value="h2">Heading 2</option>
            <option value="h3">Heading 3</option>
            <option value="blockquote">Quote Block</option>
            <option value="pre">Code Block</option>
          </select>

          <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

          {/* Formatting */}
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("bold"); }}
            className={btnClass}
            title="Bold"
          >
            <Bold className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("italic"); }}
            className={btnClass}
            title="Italic"
          >
            <Italic className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("underline"); }}
            className={btnClass}
            title="Underline"
          >
            <Underline className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("strikeThrough"); }}
            className={btnClass}
            title="Strikethrough"
          >
            <Strikethrough className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

          {/* Alignment */}
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("justifyLeft"); }}
            className={btnClass}
            title="Align Left"
          >
            <AlignLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("justifyCenter"); }}
            className={btnClass}
            title="Align Center"
          >
            <AlignCenter className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("justifyRight"); }}
            className={btnClass}
            title="Align Right"
          >
            <AlignRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("justifyFull"); }}
            className={btnClass}
            title="Justify"
          >
            <AlignJustify className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

          {/* Color & Highlight Pickers */}
          <div className="relative flex items-center gap-1">
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
                setShowTextColorPicker(!showTextColorPicker);
                setShowBgColorPicker(false);
              }}
              className={btnClass}
              title="Text Color"
            >
              <Palette className="w-4 h-4 text-blue-500" />
            </button>
            {showTextColorPicker && (
              <div className="absolute top-full left-0 mt-2 p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-30 flex gap-1.5">
                {PRESET_TEXT_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      execCmd("foreColor", c);
                      setShowTextColorPicker(false);
                    }}
                    className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-700 hover:scale-125 transition-transform"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="relative flex items-center gap-1">
            <button
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                saveSelection();
                setShowBgColorPicker(!showBgColorPicker);
                setShowTextColorPicker(false);
              }}
              className={btnClass}
              title="Highlight Color"
            >
              <Highlighter className="w-4 h-4 text-amber-500" />
            </button>
            {showBgColorPicker && (
              <div className="absolute top-full left-0 mt-2 p-2 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-xl shadow-2xl z-30 flex gap-1.5">
                {PRESET_BG_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onMouseDown={(e) => {
                      e.preventDefault();
                      execCmd("hiliteColor", c);
                      setShowBgColorPicker(false);
                    }}
                    className="w-5 h-5 rounded-full border border-slate-300 dark:border-slate-700 hover:scale-125 transition-transform"
                    style={{ backgroundColor: c }}
                  />
                ))}
              </div>
            )}
          </div>

          <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

          {/* Lists */}
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("insertUnorderedList"); }}
            className={btnClass}
            title="Bulleted List"
          >
            <List className="w-4 h-4" />
          </button>
          <button
            type="button"
            onMouseDown={(e) => { e.preventDefault(); execCmd("insertOrderedList"); }}
            className={btnClass}
            title="Numbered List"
          >
            <ListOrdered className="w-4 h-4" />
          </button>

          <div className="w-px h-5 bg-slate-300 dark:bg-slate-700 mx-1" />

          {/* Media Embed Buttons */}
          <button
            type="button"
            onClick={() => {
              saveSelection();
              setShowImageModal(true);
            }}
            className="px-2.5 py-1 rounded-lg bg-blue-50 dark:bg-blue-950/40 text-blue-600 dark:text-blue-400 text-xs font-semibold flex items-center gap-1 hover:bg-blue-100 transition-colors border border-blue-200 dark:border-blue-900/40"
            title="Embed Photo"
          >
            <ImageIcon className="w-3.5 h-3.5" />
            <span>Photo</span>
          </button>

          <button
            type="button"
            onClick={() => {
              saveSelection();
              setShowVideoModal(true);
            }}
            className="px-2.5 py-1 rounded-lg bg-purple-50 dark:bg-purple-950/40 text-purple-600 dark:text-purple-400 text-xs font-semibold flex items-center gap-1 hover:bg-purple-100 transition-colors border border-purple-200 dark:border-purple-900/40"
            title="Embed Video"
          >
            <VideoIcon className="w-3.5 h-3.5" />
            <span>Video</span>
          </button>

          <button
            type="button"
            onClick={() => {
              saveSelection();
              setShowLinkModal(true);
            }}
            className={btnClass}
            title="Add Link"
          >
            <LinkIcon className="w-4 h-4" />
          </button>
        </div>

        {/* Edit / Live Preview Tabs & Fullscreen Toggle */}
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1 bg-slate-200 dark:bg-slate-800 p-1 rounded-xl">
            <button
              type="button"
              onClick={() => setActiveTab("edit")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "edit"
                  ? "bg-white dark:bg-slate-900 text-slate-900 dark:text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Visual Editor</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("preview")}
              className={`px-3 py-1 rounded-lg text-xs font-bold transition-all flex items-center gap-1.5 ${
                activeTab === "preview"
                  ? "bg-blue-600 text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Live Article Preview</span>
            </button>
          </div>

          <button
            type="button"
            onClick={() => setIsFullscreen(!isFullscreen)}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 transition-colors border border-slate-200 dark:border-slate-700 flex items-center gap-1.5 text-xs font-semibold"
            title={isFullscreen ? "Exit Fullscreen" : "Fullscreen Focus Mode (Whole Screen)"}
          >
            {isFullscreen ? (
              <>
                <Minimize2 className="w-3.5 h-3.5 text-blue-500" />
                <span className="hidden sm:inline">Exit Fullscreen</span>
              </>
            ) : (
              <>
                <Maximize2 className="w-3.5 h-3.5 text-blue-500" />
                <span className="hidden sm:inline">Fullscreen</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Editor Content Area */}
      <div className={isFullscreen ? "flex-1 overflow-y-auto p-8 sm:p-12 max-w-5xl mx-auto w-full" : "p-6 w-full"}>
        {activeTab === "edit" ? (
          <div
            ref={editorRef}
            contentEditable
            suppressContentEditableWarning
            onInput={handleEditorChange}
            onMouseUp={saveSelection}
            onKeyUp={saveSelection}
            onBlur={saveSelection}
            style={{ minHeight: isFullscreen ? "70vh" : minHeight }}
            className="prose prose-slate dark:prose-invert max-w-none outline-none focus:outline-none article-body text-slate-900 dark:text-slate-100 font-geist leading-relaxed text-base sm:text-lg"
          />
        ) : (
          <div className="min-h-[400px] p-6 sm:p-10 bg-slate-50 dark:bg-[#07111f] rounded-xl border border-slate-200 dark:border-slate-800">
            <div className="text-xs font-mono font-bold text-amber-600 dark:text-amber-400 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <Sparkles className="w-4 h-4" /> LIVE ARTICLE DISPLAY PREVIEW
            </div>
            <div
              className="prose prose-slate dark:prose-invert max-w-none article-body text-base sm:text-lg"
              dangerouslySetInnerHTML={{ __html: contentHtml || "<p class='text-slate-400 italic'>Empty article content.</p>" }}
            />
          </div>
        )}
      </div>

      {/* Image Modal */}
      {showImageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <ImageIcon className="w-5 h-5 text-blue-500" /> Insert Photo
            </h3>
            
            {/* Tab switch between Local File Upload and URL */}
            <div className="flex rounded-xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
              <button
                type="button"
                onClick={() => setImageSourceType("file")}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  imageSourceType === "file"
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Upload File
              </button>
              <button
                type="button"
                onClick={() => setImageSourceType("url")}
                className={`flex-1 py-1.5 text-xs font-semibold rounded-lg transition-colors ${
                  imageSourceType === "url"
                    ? "bg-white dark:bg-slate-900 text-blue-600 dark:text-blue-400 shadow-sm"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                Image URL
              </button>
            </div>

            <div className="space-y-3">
              {imageSourceType === "file" ? (
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-1">Choose Photo from Computer</label>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    disabled={isUploading}
                    className="w-full text-xs text-slate-500 file:mr-4 file:py-2 file:px-4 file:rounded-xl file:border-0 file:text-xs file:font-semibold file:bg-blue-50 file:text-blue-700 hover:file:bg-blue-100 dark:file:bg-blue-950 dark:file:text-blue-300"
                  />
                  {isUploading && (
                    <p className="text-xs text-blue-500 mt-2 font-medium animate-pulse flex items-center gap-1.5">
                      <span className="w-2 h-2 rounded-full bg-blue-500 animate-ping" /> Uploading image to server...
                    </p>
                  )}
                  {imageUrl && imageSourceType === "file" && (
                    <div className="mt-3 p-2.5 rounded-xl bg-emerald-50/50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-center gap-3">
                      <div className="w-12 h-12 rounded-lg overflow-hidden bg-slate-200 dark:bg-slate-800 flex-shrink-0 border border-slate-300 dark:border-slate-700">
                        <img src={imageUrl} alt="Uploaded preview" className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-300 flex items-center gap-1.5">
                          <Check className="w-3.5 h-3.5 text-emerald-500" /> Photo uploaded securely
                        </p>
                        <p className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          Ready to embed in article
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-1">Image URL</label>
                  <input
                    type="url"
                    placeholder="https://example.com/photo.jpg"
                    value={imageUrl}
                    onChange={(e) => setImageUrl(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                  />
                </div>
              )}

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-1">Caption / Alt Text</label>
                <input
                  type="text"
                  placeholder="Photo description"
                  value={imageAlt}
                  onChange={(e) => setImageAlt(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-1">Alignment</label>
                <select
                  value={imageAlign}
                  onChange={(e: any) => setImageAlign(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none"
                >
                  <option value="center">Center Block</option>
                  <option value="full">Full Width</option>
                  <option value="left">Wrap Left</option>
                  <option value="right">Wrap Right</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowImageModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={insertPhoto}
                disabled={isUploading || !imageUrl}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-500 disabled:opacity-50 shadow-md"
              >
                Embed Photo
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Video Modal */}
      {showVideoModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <VideoIcon className="w-5 h-5 text-purple-500" /> Embed Video
            </h3>
            
            <div>
              <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-1">YouTube, Vimeo, or MP4 URL</label>
              <input
                type="url"
                placeholder="https://www.youtube.com/watch?v=..."
                value={videoUrl}
                onChange={(e) => setVideoUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-purple-500"
              />
              <p className="text-[11px] text-slate-400 mt-1">Supports YouTube videos, Vimeo links, or direct .mp4 files.</p>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowVideoModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={insertVideo}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-500 shadow-md"
              >
                Embed Video
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Link Modal */}
      {showLinkModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl space-y-4">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
              <LinkIcon className="w-5 h-5 text-blue-500" /> Insert Hyperlink
            </h3>
            
            <div>
              <label className="block text-xs font-mono font-bold text-slate-500 uppercase mb-1">Target URL</label>
              <input
                type="url"
                placeholder="https://..."
                value={linkUrl}
                onChange={(e) => setLinkUrl(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowLinkModal(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={insertCustomLink}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-500 shadow-md"
              >
                Insert Link
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
