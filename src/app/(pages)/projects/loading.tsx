export default function Loading() {
  return (
    <div className='animate-pulse py-10 md:py-14'>
      <div className='mb-8 max-w-2xl space-y-3'>
        <div className='h-3 w-28 rounded bg-muted' />
        <div className='h-10 w-44 rounded bg-muted' />
        <div className='h-4 w-full max-w-lg rounded bg-muted' />
      </div>
      <div className='mb-8 flex gap-2'>
        {[1, 2, 3].map((i) => (
          <div key={i} className='h-7 w-20 rounded-full bg-muted' />
        ))}
      </div>
      <div className='mb-10 h-52 rounded-lg border border-border bg-card' />
      <div className='grid grid-cols-1 gap-x-10 gap-y-8 md:grid-cols-2'>
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className='space-y-3 border-t border-border pt-5'>
            <div className='h-6 w-36 rounded bg-muted' />
            <div className='h-4 w-full rounded bg-muted' />
            <div className='h-4 w-4/5 rounded bg-muted' />
          </div>
        ))}
      </div>
    </div>
  );
}
