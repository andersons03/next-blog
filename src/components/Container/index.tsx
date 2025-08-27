type ContainerProps = {
  children: React.ReactNode;
};

const Container = ({ children }: ContainerProps) => {
  return (
    <div className='bg-slate-100 text-slate-800 min-h-screen'>
      <div className='max-w-screen-xl mx-auto px-8'> {children}</div>
    </div>
  );
};

export default Container;
