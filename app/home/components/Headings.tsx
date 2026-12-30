/** HeadinsAndSubheadings component representing the headings and subheadings section of the portfolio website.
 *
 * @returns {JSX.Element} The rendered HeadinsAndSubheadings component.
 */
const HeadinsAndSubheadings = () => {
  return (
    <div>
      <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-400">
        <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
        Software Engineer
      </div>
      <h1 className="mt-2.5 text-3xl font-bold tracking-tight text-gh-text sm:text-4xl">
        Ervin Pepic
      </h1>
      <p className="mt-1 text-sm text-gh-muted sm:whitespace-nowrap sm:text-base">
        Web, Mobile & Systems
      </p>
    </div>
  );
};

export default HeadinsAndSubheadings;