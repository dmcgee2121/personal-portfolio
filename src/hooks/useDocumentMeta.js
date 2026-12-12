import { useEffect } from 'react'

// Sets the tab title and meta description for the current page, restoring the defaults on leave.
export default function useDocumentMeta(title, description) {
  useEffect(() => {
    const previousTitle = document.title
    const meta = document.querySelector('meta[name="description"]')
    const previousDescription = meta?.getAttribute('content')
    document.title = title
    if (meta && description) meta.setAttribute('content', description)
    return () => {
      document.title = previousTitle
      if (meta && previousDescription) meta.setAttribute('content', previousDescription)
    }
  }, [title, description])
}
