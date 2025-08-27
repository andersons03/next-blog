type ErrorMessageProps = {
  title: string;
  contentTitle: string;
  content?: string;
};

export const ErrorMessage = ({
  title,
  content,
  contentTitle,
}: ErrorMessageProps) => {
  return (
    <>
      <title>{title}</title>
      <section className='min-h-[320px] bg-slate-900 text-slate-100 mb-16 p-8 rounded-xl flex items-center justify-center text-center'>
        <div>
          <h1 className='text-7xl/normal mb-2 font-extrabold'>
            {contentTitle}
          </h1>
          {content && <p>{content}</p>}
        </div>
      </section>
    </>
  );
};
