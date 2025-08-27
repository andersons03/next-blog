function SpinLoader() {
  console.log('Spinload chamado');

  return (
    <div className='flex justify-center items-center'>
      <div className='w-10 h-10 rounded-full border-[5px] m-4  border-slate-300 border-t-red-800 animate-spin'></div>
    </div>
  );
}

export default SpinLoader;
