import { urlFor } from "@/sanity/lib/image"
import Link from "next/link"

interface Posts{
    title: string,
    lang: string,
    subtitle: string,
    cover: any,
    slug: any,
    _createdAt: string
}

export function PostCard({post} : {post : Posts}){
    const date = new Date(post._createdAt);
    const formattedDate = date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        timeZone: 'UTC' 
    });

    return <Link href={`/blog/${post.slug.current}`} className={`relative px-5 lg:px-8 py-4 items-center-safe rounded-md overflow-clip group`}>
            <div className="absolute w-2/3 h-full right-0 top-0 bg-cover bg-center group-hover:scale-105 transition-transform duration-300" style={{backgroundImage: `url(${urlFor(post.cover).url()})`}}></div>
            <div className="absolute inset-0 bg-linear-to-r from-gray-900 from-50% to-gray-900/60 to-90%"></div>
            <div className="relative z-40">
                <div className="grid grid-cols-2 items-center-safe">
                    <h1 className={`font-bold text-sm md:text-[1rem]`}>{post.title}</h1>
                    {/* <div className="flex gap-2 items-center">
                        <h1 className={`font-bold text-sm md:text-[1rem]`}>{post.title}</h1>
                        <p className="px-2 bg-gray-500/50 text-xs font-bold rounded-xs h-fit">{post.lang}</p>
                    </div> */}
                    <p className="ml-auto text-[0.5rem] md:text-[0.65rem] font-light text-gray-400">{formattedDate}</p>
                </div>
                <div className="grid grid-cols-2 items-center-safe">
                    <p className={`text-[0.625rem] md:text-xs font-light text-gray-400 text-shadow-gray-900 text-shadow-lg max-w-full`}>{post.subtitle}</p>
                    <p className="ml-auto px-2 bg-gray-500/50 text-xs font-bold rounded-xs h-fit">{post.lang}</p>
                </div>
            </div>
        </Link>
}