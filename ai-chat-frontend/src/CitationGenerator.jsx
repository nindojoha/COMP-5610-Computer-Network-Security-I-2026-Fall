import { useState } from 'react'
import './CitationGenerator.css'

// Convert an author name from "First Last" to "Last, First".
// Format a single author's name based on the selected citation style.
function formatAuthor(name, style) {
  const parts = name.trim().split(/\s+/)

  if (parts.length < 2) return name.trim()

  const lastName = parts.pop()
  const firstNames = parts.join(' ')

  // APA uses initials instead of full given names.
  if (style === 'APA') {
    const initials = parts
      .map((part) => `${part.charAt(0).toUpperCase()}.`)
      .join(' ')

    return `${lastName}, ${initials}`
  }

  // MLA and Chicago use the author's full given name.
  return `${lastName}, ${firstNames}`
}

// Create a citation from the selected source information.
function generateCitation(data) {
  const { style, sourceType, author, title, year, publisher, journal, volume, issue, pages } = data

  if (!author.trim() || !title.trim() || !year.trim()) {
    return ''
  }

  const formattedAuthor = formatAuthor(author, style)

  // APA 7th Edition (simplified single-author formatting).
  if (style === 'APA') {
    if (sourceType === 'Book') {
      return `${formattedAuthor}. (${year}). ${title}. ${publisher}.`
    }

    return `${formattedAuthor}. (${year}). ${title}. ${journal}, ${volume}(${issue}), ${pages}.`
  }

  // MLA 9th Edition (simplified single-author formatting).
  if (style === 'MLA') {
    if (sourceType === 'Book') {
      return `${formattedAuthor}. ${title}. ${publisher}, ${year}.`
    }

    return `${formattedAuthor}. "${title}." ${journal}, vol. ${volume}, no. ${issue}, ${year}, pp. ${pages}.`
  }

  // Chicago Author-Date (simplified single-author formatting).
  if (style === 'Chicago') {
    if (sourceType === 'Book') {
      return `${formattedAuthor}. ${year}. ${title}. ${publisher}.`
    }

    return `${formattedAuthor}. ${year}. "${title}." ${journal} ${volume}, no. ${issue}: ${pages}.`
  }

  return ''
}

export default function CitationGenerator() {
  const [form, setForm] = useState({
    style: 'APA',
    sourceType: 'Book',
    author: '',
    title: '',
    year: '',
    publisher: '',
    journal: '',
    volume: '',
    issue: '',
    pages: '',
  })

  const [citation, setCitation] = useState('')
  const [copied, setCopied] = useState(false)

  // Update form state whenever an input changes.
  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }))
    setCitation('')
    setCopied(false)
  }

  // Generate a citation using the selected format.
  const handleGenerate = () => {
    setCitation(generateCitation(form))
    setCopied(false)
  }

  // Copy the generated citation to the clipboard.
  const handleCopy = async () => {
    if (!citation) return

    try {
      await navigator.clipboard.writeText(citation)
      setCopied(true)
    } catch {
      setCopied(false)
    }
  }

  return (
    <main className="citation-panel">
      <section className="citation-container">
        <header className="citation-header">
          <h1>Citation Generator</h1>
          <p>Create academic citations in APA, MLA, or Chicago format.</p>
        </header>

        <div className="citation-card">
          <div className="citation-grid">
            <label>
              Citation Style
              <select
                value={form.style}
                onChange={(event) => updateField('style', event.target.value)}
              >
                <option value="APA">APA 7th Edition</option>
                <option value="MLA">MLA 9th Edition</option>
                <option value="Chicago">Chicago Author-Date</option>
              </select>
            </label>

            <label>
              Source Type
              <select
                value={form.sourceType}
                onChange={(event) => updateField('sourceType', event.target.value)}
              >
                <option value="Book">Book</option>
                <option value="Journal">Journal Article</option>
              </select>
            </label>

            <label>
              Author
              <input
                value={form.author}
                placeholder="John Smith"
                onChange={(event) => updateField('author', event.target.value)}
              />
            </label>

            <label>
              Publication Year
              <input
                value={form.year}
                placeholder="2026"
                onChange={(event) => updateField('year', event.target.value)}
              />
            </label>

            <label className="citation-full">
              Title
              <input
                value={form.title}
                placeholder="Enter the source title"
                onChange={(event) => updateField('title', event.target.value)}
              />
            </label>

            {form.sourceType === 'Book' ? (
              <label className="citation-full">
                Publisher
                <input
                  value={form.publisher}
                  placeholder="Publisher name"
                  onChange={(event) => updateField('publisher', event.target.value)}
                />
              </label>
            ) : (
              <>
                <label className="citation-full">
                  Journal Name
                  <input
                    value={form.journal}
                    placeholder="Journal name"
                    onChange={(event) => updateField('journal', event.target.value)}
                  />
                </label>

                <label>
                  Volume
                  <input
                    value={form.volume}
                    onChange={(event) => updateField('volume', event.target.value)}
                  />
                </label>

                <label>
                  Issue
                  <input
                    value={form.issue}
                    onChange={(event) => updateField('issue', event.target.value)}
                  />
                </label>

                <label className="citation-full">
                  Pages
                  <input
                    value={form.pages}
                    placeholder="10-25"
                    onChange={(event) => updateField('pages', event.target.value)}
                  />
                </label>
              </>
            )}
          </div>

          <button className="citation-generate" onClick={handleGenerate} type="button">
            Generate Citation
          </button>
        </div>

        <div className="citation-result">
          <div className="citation-result-header">
            <h2>Generated Citation</h2>

            <button
              type="button"
              onClick={handleCopy}
              disabled={!citation}
              className="citation-copy"
            >
              {copied ? 'Copied!' : 'Copy Citation'}
            </button>
          </div>

          <p>{citation || 'Enter your source details and click Generate Citation.'}</p>
        </div>

        <p className="citation-note">
          This tool provides simplified citation formatting for a single author.
          Verify the final citation against your required style guide.
        </p>
      </section>
    </main>
  )
}