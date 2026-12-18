# Brief: convert each chapter's reference list to APA 7

Working directory: c:\Users\Paul Clough\Code\a8-ai-adoption-guide

Paul approved a pilot on internal/marketing/restyled/briefings/governance.md (section 7, "Key references"). Read that file's section first: it is the template. Repeat it for each file you are given. Only the files under internal/marketing/restyled/ change. Never touch content/ (the website keeps its inline links).

## What to do
1. Find the chapter's reference-style section (usually "Key references", "Further resources", "Full reference list", "Named tools and references", "Where to find the sources", "Notes on sources"). Keep the heading text exactly as it is.
2. Rewrite its entries in APA 7th edition as plain paragraphs: one reference per paragraph, a blank line between, no bullets, no numbers, no indent, no bold group labels or sub-headings, alphabetical by first author or organisation (ignore "The"). Format: `Author. (Year). *Title in italics*. Publisher (only if different from author). URL` . Articles: `Author. (Year). Title. *Journal*, volume(issue), pages. https://doi.org/...` (prefer a DOI when one exists). Web pages with no date: `(n.d.)`. Month dates: `(2026, April)`. Titles in sentence case as APA requires (keep proper nouns and official standard titles). Group authors are organisations written in full, with the abbreviation left out (International Organization for Standardization, National Institute of Standards and Technology, Information Commissioner's Office, European Commission, World Economic Forum). Standards: `International Organization for Standardization. (2023). *ISO/IEC 42001:2023 Information technology - Artificial intelligence - Management system*. URL`.
3. Keep every URL that was in the section, exactly as it was (plain text, no markdown link syntax). Keep every source. Merge duplicates only if they are plainly the same source.
4. Verify the year, author and exact title of every source you cannot take from the entry itself, using WebFetch / WebSearch (load them with ToolSearch "select:WebSearch,WebFetch"). If a PDF is fetched you may read its first pages with pypdf. If you cannot verify a year, use (n.d.). Never guess a year, author, volume or page. List every entry you could not verify in your reply.
5. Drop the one-line annotations after each source (APA has none). Entries that are not external sources (cross-references to other briefings, guides or Analytics8 pages) go into ONE final paragraph beginning "Related briefings:" written as flowing prose, keeping the section numbers and the reason each is related. If the section has no such entries, add nothing.
6. Elsewhere in the file make NO edits, except: if the section was introduced by a sentence ("Links go to...", "Numbers match..."), rewrite it to fit (or remove it if it is no longer true). If a table of sources is turned into references, drop the table and its access column but keep what the access column said only if it matters (e.g. needs a form), as a short note in the reference paragraph is NOT allowed; omit it.
7. Hard rules: no em or en dashes (use a plain hyphen in titles where the original has a dash). British spelling in our own prose, but never alter a source's own title or author spelling. No client names. No new facts. Keep the closing italic disclaimer after the horizontal rule exactly as is.
8. In-text mentions elsewhere in the chapter are left alone.

## Check
Run `python scripts/book/check-restyle.py <rel>`; list-item counts will differ now (expected) and "terms missing" for plain acronym counts are known noise. Make sure `urls:` shows no missing URL. If it does, restore the URL.

## Reply
Per file: path, number of references, any URL dropped (should be none), and the entries whose year or title you could not verify. Keep it short. No file contents.
