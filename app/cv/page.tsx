function Page() {
  return (
    <div className="min-h-screen bg-neutral-100 px-3 pb-3 pt-20 sm:px-6 sm:pb-6">
      <iframe
        src={'/Curriculum Vitae Jan-Willem van Bremen - English.pdf'}
        title="Curriculum Vitae Jan-Willem van Bremen"
        className="mx-auto h-[calc(100vh-6rem)] w-full max-w-6xl rounded-2xl border border-neutral-200 bg-neutral-50 shadow-xl dark:border-neutral-800 dark:bg-neutral-900"
      />
    </div>
  );
}

export default Page;
