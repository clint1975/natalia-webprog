import Button from '../components/Button';

const ArticlePage = () => {
    return (
    <div className="flex w-full flex-col gap-6">
        <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6
    sm:px-6 sm:py-8 lg:px-8">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.28em] text-zinc-500">
                Dev Notes
            </p>
            <h1 className="max-w-xl text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl">
                Developer Thoughts, Tutorials, and Occasional Chaos
            </h1>
            <p className="mt-4 max-w-lg text-sm leading-7 text-zinc-600 sm:text-base">
                A mix of coding tutorials, developer experiences, 
                debugging adventures, and moments where everything 
                finally worked for no reason.
            </p>
            <div className="mt-6">
                <Button to="/">Back Home</Button>
            </div>
        </section>

        <section className="border-y-2 border-zinc-900 bg-zinc-50 px-4 py-6
    sm:px-6 sm:py-8 lg:px-8">
            <div className="mb-6">
                <p className="text-[11px] font-semibold uppercase tracking-
                [0.28em] text-zinc-500">
                    Featured Blogs
                </p>
                <h2 className="mt-2 text-2xl font-semiblod text-zinc-
        900">Thoughts and Experiences in Modern Web Development</h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <article className="rounded-3xl border-2 border-zinc-900 bg-
                zinc-100 p-4">
                    <div className="flex aspect-4/3 items-center justify-center
                     rounded-[1.25rem] bg-zinc-200">
                        <img
                                    src="src/assets/react logo.jpg"
                                    alt="quote"
                                    className="h-full w-full object-cover"
                                />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase
                    tracking[0.24em] text-zinc-500">
                        REACT
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-
                    900"> Why My First React Project Almost Broke Me</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        The struggles, debugging sessions, and lessons I 
                        learned while building my first React application.
                    </p>
                    <Button className="mt-4">Read More</Button>
                </article>

                <article className="rounded-3xl border-2 border-zinc-900 bg-
                zinc-100 p-4">
                   <div className="flex aspect-4/3 items-center justify-center
                     rounded-[1.25rem] bg-zinc-200">
                        <img
                                    src="src/assets/tailwind.jpg"
                                    alt="quote"
                                    className="h-full w-full object-cover"
                                />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase
                    tracking[0.24em] text-zinc-500">
                        TAILWIND CSS
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-
                    900">Building Clean UI Without Losing My Mind</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        How Tailwind CSS helped me create responsive and modern 
                        interfaces with cleaner and faster styling.
                    </p>
                    <Button className="mt-4">Read More</Button>
                </article>

                <article className="rounded-3xl border-2 border-zinc-900 bg-
                zinc-100 p-4">
                    <div className="flex aspect-4/3 items-center justify-center
                     rounded-[1.25rem] bg-zinc-200">
                        <img
                                    src="src/assets/error card 3.jpg"
                                    alt="quote"
                                    className="h-full w-full object-cover"
                                />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase
                    tracking[0.24em] text-zinc-500">
                        DEBUGGING
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-
                    900">The Bug Disappeared the Moment I Asked for Help</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        A normal developer experience where the 
                        error magically fixed itself after explaining it to someone else.
                    </p>
                    <Button className="mt-4">Read More</Button>
                </article>

                <article className="rounded-3xl border-2 border-zinc-900 bg-
                zinc-100 p-4">
                    <div className="flex aspect-4/3 items-center justify-center
                     rounded-[1.25rem] bg-zinc-200">
                        <img
                                    src="src/assets/workspace card 4.jpg"
                                    alt="quote"
                                    className="h-full w-full object-cover"
                                />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase
                    tracking[0.24em] text-zinc-500">
                        WEB DEVELOPMENT
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-
                    900">Things I Wish I Knew Before Learning Web Development</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        Important lessons and beginner mistakes 
                        I discovered throughout my coding journey.
                    </p>
                    <Button className="mt-4">Read More</Button>
                </article>

                <article className="rounded-3xl border-2 border-zinc-900 bg-
                zinc-100 p-4">
                    <div className="flex aspect-4/3 items-center justify-center
                     rounded-[1.25rem] bg-zinc-200">
                        <img
                                    src="src/assets/ui card 5.jpg"
                                    alt="quote"
                                    className="h-full w-full object-cover"
                                />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase
                    tracking[0.24em] text-zinc-500">
                        UI/UX
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-
                    900">Why Good Spacing Makes Websites Look Professional</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        Learning how spacing, typography, and layout 
                        improved the quality of my website designs.
                    </p>
                    <Button className="mt-4">Read More</Button>
                </article>

                <article className="rounded-3xl border-2 border-zinc-900 bg-
                zinc-100 p-4">
                    <div className="flex aspect-4/3 items-center justify-center
                     rounded-[1.25rem] bg-zinc-200">
                        <img
                                    src="src/assets/css card 6.jpg"
                                    alt="quote"
                                    className="h-full w-full object-cover"
                                />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase
                    tracking[0.24em] text-zinc-500">
                        FRONTEND
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-
                    900">Centering a Div Should Not Be This Difficult</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        A developer story about fighting CSS for hours 
                        just to perfectly align one single element.
                    </p>
                    <Button className="mt-4">Read More</Button>
                </article>

                <article className="rounded-3xl border-2 border-zinc-900 bg-
                zinc-100 p-4">
                    <div className="flex aspect-4/3 items-center justify-center
                     rounded-[1.25rem] bg-zinc-200">
                        <img
                                    src="src/assets/wireframe card 7.jpg"
                                    alt="quote"
                                    className="h-full w-full object-cover"
                                />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase
                    tracking[0.24em] text-zinc-500">
                        WEB DESIGN
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-
                    900">How I Started Creating Modern Website Layouts</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        My journey from simple layouts to designing 
                        cleaner and more responsive website interfaces.
                    </p>
                    <Button className="mt-4">Read More</Button>
                </article>

                <article className="rounded-3xl border-2 border-zinc-900 bg-
                zinc-100 p-4">
                    <div className="flex aspect-4/3 items-center justify-center
                     rounded-[1.25rem] bg-zinc-200">
                        <img
                                    src="src/assets/coffee card 8.jpg"
                                    alt="quote"
                                    className="h-full w-full object-cover"
                                />
                    </div>
                    <p className="mt-4 text-[11px] font-semibold uppercase
                    tracking[0.24em] text-zinc-500">
                        DEVELOPER LIFE
                    </p>
                    <h3 className="mt-2 text-lg font-semibold text-zinc-
                    900">Debugging at 2AM Builds Character</h3>
                    <p className="mt-3 text-sm leading-6 text-zinc-600">
                        Late-night coding sessions, random errors, 
                        and the strange satisfaction of finally fixing everything.
                    </p>
                    <Button className="mt-4">Read More</Button>
                </article>

            </div>
        </section>
    </div>
);
};

export default ArticlePage;