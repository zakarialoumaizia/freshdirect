export default function Loading() {
  return (
    <div className="min-h-screen bg-[#F8F9FA] flex items-center justify-center">
      <div className="text-center space-y-6">
        <div className="relative">
          <div className="w-20 h-20 mx-auto border-4 border-gray-200 rounded-full" />
          <div className="absolute inset-0 w-20 h-20 mx-auto border-4 border-[#2FBF3A] border-t-transparent rounded-full animate-spin" />
        </div>
        <div className="space-y-2">
          <p className="text-lg font-bold text-gray-800">جاري التحميل...</p>
          <p className="text-sm text-gray-500">يرجى الانتظار</p>
        </div>
      </div>
    </div>
  );
}
