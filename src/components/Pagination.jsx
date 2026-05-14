import React from 'react'

const getPages = (current, total) => {
  const pages = []

  if (total <= 5) {
    for (let i = 1; i <= total; i++) {
      pages.push(i)
    }
  } else {
    if (current <= 3) {
      pages.push(1, 2, 3, '...', total)
    } else if (current >= total - 2) {
      pages.push(1, '...', total - 2, total - 1, total)
    } else {
      pages.push(1, '...', current - 1, current, current + 1, '...', total)
    }
  }

  return pages
}

function Pagination({ page, pageHandler, dynamicPage }) {
  return (
    <div className='mt-10 flex justify-center items-center gap-1 mb-5'>

      {/* Prev */}
      <button
        disabled={page === 1}
        className={`${page === 1 ? "bg-red-400" : "bg-red-500"} text-white px-3 py-1 rounded-md`}
        onClick={() => pageHandler(page - 1)}
      >
        Prev
      </button>

      {/* Pages */}
      {
        getPages(page, dynamicPage).map((item, index) => (
          <span
            key={index}
            onClick={() => typeof item === "number" && pageHandler(item)}
            className={`cursor-pointer px-2 
            ${item === page ? "font-bold text-red-600" : "text-black"}`}
          >
            {item}
          </span>
        ))
      }

      {/* Next */}
      <button
        disabled={page === dynamicPage}
        className={`${page === dynamicPage ? "bg-red-400" : "bg-red-500"} text-white px-3 py-1 rounded-md`}
        onClick={() => pageHandler(page + 1)}
      >
        Next
      </button>

    </div>
  )
}

export default Pagination






