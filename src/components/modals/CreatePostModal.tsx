import { CornerDownLeft, Send, X } from "lucide-react";
import type React from "react";
import { useState } from "react";

const CATEGORIES = ["Технології", "Наука", "Мистецтво", "Політика", "Новини"];

interface CreatePostModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSubmit: (data: {
    title: string;
    content: string;
    category: string;
    subcategory: string;
  }) => Promise<void>;
  isLoading: boolean;
}

export const CreatePostModal: React.FC<CreatePostModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
  isLoading,
}) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0]);
  const [subcategory, setSubcategory] = useState("");

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    await onSubmit({
      title,
      content,
      category,
      subcategory: subcategory.trim() || category,
    });

    setTitle("");
    setContent("");
    setCategory(CATEGORIES[0]);
    setSubcategory("");
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4">
      <div className="bg-zinc-900 rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl border border-zinc-700/50 transform transition-all">
        <div className="flex justify-between items-center p-5 border-b border-zinc-800">
          <h2 className="text-xl font-bold text-white flex items-center">
            <CornerDownLeft className="w-5 h-5 mr-2 text-amber-500" /> Створити
            новий пост
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-full text-gray-400 hover:bg-zinc-800 hover:text-white transition-colors"
            disabled={isLoading}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-5">
          <div>
            <label
              htmlFor="title"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Заголовок
            </label>
            <input
              id="title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Введіть заголовок посту"
              className="w-full bg-zinc-800 text-white rounded-lg p-3 border border-zinc-700 focus:ring-amber-500 focus:border-amber-500 transition-all"
              required
              disabled={isLoading}
            />
          </div>

          <div>
            <label
              htmlFor="content"
              className="block text-sm font-medium text-gray-300 mb-1"
            >
              Зміст
            </label>
            <textarea
              id="content"
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Поділіться своїми думками..."
              rows={6}
              className="w-full bg-zinc-800 text-white rounded-lg p-3 border border-zinc-700 focus:ring-amber-500 focus:border-amber-500 resize-none transition-all"
              required
              disabled={isLoading}
            />
          </div>

          <div className="flex space-x-4">
            <div className="flex-1">
              <label
                htmlFor="category"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Категорія
              </label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-zinc-800 text-white rounded-lg p-3 border border-zinc-700 focus:ring-amber-500 focus:border-amber-500 transition-all appearance-none"
                disabled={isLoading}
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex-1">
              <label
                htmlFor="subcategory"
                className="block text-sm font-medium text-gray-300 mb-1"
              >
                Підкатегорія (необов'язково)
              </label>
              <input
                id="subcategory"
                type="text"
                value={subcategory}
                onChange={(e) => setSubcategory(e.target.value)}
                placeholder="Наприклад, 'Квантова фізика'"
                className="w-full bg-zinc-800 text-white rounded-lg p-3 border border-zinc-700 focus:ring-amber-500 focus:border-amber-500 transition-all"
                disabled={isLoading}
              />
            </div>
          </div>

          <div className="pt-3">
            <button
              type="submit"
              className={`w-full flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-xl shadow-sm text-black transition-all ${
                isLoading
                  ? "bg-gray-500 cursor-not-allowed"
                  : "bg-amber-500 hover:bg-amber-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500"
              }`}
              disabled={isLoading || !title.trim() || !content.trim()}
            >
              {isLoading ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-black mr-3"></div>
                  Відправлення...
                </>
              ) : (
                <>
                  <Send className="w-5 h-5 mr-2" /> Опублікувати пост
                </>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
