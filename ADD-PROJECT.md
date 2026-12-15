# Adding a project

1. Copy src/components/projects/FlowStudio.jsx to a new file in the same folder. Rename the default function to your component name. Keep the named export called project.
2. Replace the slug with a unique URL segment. Update the text, stack, links and screenshots. Remove any fields that no longer apply. An empty liveUrl hides the live button. Set featured to false for a project that belongs only on the full list.
3. Save screenshots in public/images/projects/your-slug/ and use /images/projects/your-slug/filename.webp in the component. Use screenshots: [] and coverImage: '' if you have no images.
4. In src/components/projects/index.js add an import following the existing pattern and put the module name in studies. This order controls both lists. Keep three featured entries for a single desktop row.
5. Run npm run dev. Check /, /projects and /projects/your-slug. Run npm run build before publishing.

ProjectLayout handles the shared sections. To add custom content, put JSX between the opening and closing ProjectLayout tags. ProjectGallery handles image navigation and zoom. ProjectDetail needs no edits.
