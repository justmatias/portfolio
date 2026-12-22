export default function Loading() {
  return (
    <div className='animate-pulse py-10 md:py-14'>
      <div className='mb-8 max-w-2xl space-y-3'>
        <div className='h-3 w-24 rounded bg-muted' />
        <div className='h-10 w-48 rounded bg-muted' />
        <div className='h-4 w-full max-w-md rounded bg-muted' />
      </div>
      {[1, 2].map((section) => (
        <div key={section} className='mb-10 border-t border-border pt-6'>
          <div className='mb-5 h-7 w-28 rounded bg-muted' />
          <div className='grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5'>
            {[1, 2, 3, 4, 5].map((i) => (
              <div
                key={i}
                className='h-24 rounded-lg border border-border bg-card'
              />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
