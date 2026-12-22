export default function Loading() {
  return (
    <div className='animate-pulse py-10 md:py-14'>
      <div className='mb-10 max-w-2xl space-y-3'>
        <div className='h-3 w-36 rounded bg-muted' />
        <div className='h-10 w-64 rounded bg-muted' />
        <div className='h-4 w-full max-w-lg rounded bg-muted' />
      </div>
      <div className='space-y-6 border-t border-border py-8'>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className='space-y-2 border-b border-border pb-4'>
            <div className='h-5 w-56 rounded bg-muted' />
            <div className='h-4 w-full max-w-xl rounded bg-muted' />
          </div>
        ))}
      </div>
    </div>
  );
}
