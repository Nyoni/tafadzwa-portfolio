export default function EmailSidebar() {
  return (
    <div className="hidden lg:flex fixed right-8 bottom-0 flex-col items-center gap-6">
      <a
        href="mailto:youremail@example.com"
        className="rotate-90 text-gray-400 hover:text-[#64ffda]"
      >
        tafnyoni123@gmail.com
      </a>

      <div className="w-px h-24 bg-gray-500"></div>
    </div>
  );
}