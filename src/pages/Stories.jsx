import { Share2, Heart } from 'lucide-react';

const stories = [
    {
        id: 1,
        name: 'Rocky',
        status: 'Adopted',
        beforeImg: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?q=80&w=1000&auto=format&fit=crop',
        afterImg: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?q=80&w=1000&auto=format&fit=crop',
        story: 'Rocky was found wandering the streets, malnourished and afraid. After 3 months of care and love, he transformed into a happy, healthy dog and found his forever home with the Johnson family.',
    },
    {
        id: 2,
        name: 'Whiskers',
        status: 'Recovered',
        beforeImg: 'https://images.unsplash.com/photo-1532386236358-a415a76dfec6?q=80&w=1000&auto=format&fit=crop',
        afterImg: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?q=80&w=1000&auto=format&fit=crop',
        story: 'Whiskers had a severe eye infection when we found her. Thanks to our vet team, she made a full recovery and is now the most playful kitten in our shelter.',
    },
    {
        id: 3,
        name: 'Luna',
        status: 'In Rehabilitation',
        beforeImg: 'https://images.unsplash.com/photo-1605639156481-244775d6f803?q=80&w=1000&auto=format&fit=crop',
        afterImg: 'https://images.unsplash.com/photo-1517849845537-4d257902454a?q=80&w=1000&auto=format&fit=crop',
        story: 'Luna was rescued from a hoarding situation. She was terrified of humans but is slowly learning to trust again. She loves belly rubs now!',
    },
];

const Stories = () => {
    return (
        <div className="pt-28 pb-20 bg-cream min-h-screen">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <span className="text-warm-red font-bold uppercase tracking-wider text-sm mb-2 block">Success Stories</span>
                    <h1 className="text-5xl font-bold text-slate-800 mb-6">Miracles Happen Every Day</h1>
                    <p className="text-xl text-slate-600 leading-relaxed max-w-2xl mx-auto">
                        These transformations are only possible because of your support. See how love and care change lives.
                    </p>
                </div>

                <div className="space-y-20">
                    {stories.map((story, index) => (
                        <div key={story.id} className={`flex flex-col lg:flex-row items-center gap-12 ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>

                            {/* Images */}
                            <div className="w-full lg:w-1/2 grid grid-cols-2 gap-4">
                                <div className="relative group">
                                    <div className="absolute top-4 left-4 bg-black/70 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide z-10">Before</div>
                                    <img src={story.beforeImg} alt={`${story.name} before`} className="rounded-2xl shadow-lg w-full h-64 object-cover filter grayscale group-hover:grayscale-0 transition-all duration-500" />
                                </div>
                                <div className="relative">
                                    <div className="absolute top-4 left-4 bg-warm-red text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide z-10">After</div>
                                    <img src={story.afterImg} alt={`${story.name} after`} className="rounded-2xl shadow-lg w-full h-64 object-cover border-4 border-white" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="w-full lg:w-1/2">
                                <div className="flex items-center space-x-3 mb-4">
                                    <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${story.status === 'Adopted' ? 'bg-green-100 text-green-700' : 'bg-blue-100 text-blue-700'
                                        }`}>
                                        {story.status}
                                    </span>
                                    <div className="h-px bg-slate-200 flex-grow"></div>
                                </div>

                                <h2 className="text-4xl font-bold text-slate-800 mb-6">{story.name}'s Journey</h2>
                                <p className="text-lg text-slate-600 leading-relaxed mb-8">
                                    {story.story}
                                </p>

                                <div className="flex items-center space-x-6">
                                    <button className="flex items-center space-x-2 text-warm-red font-bold hover:text-slate-800 transition-colors">
                                        <Heart className="w-5 h-5 fill-current" />
                                        <span>Sponsor a Pet</span>
                                    </button>
                                    <button className="flex items-center space-x-2 text-slate-500 font-bold hover:text-warm-red transition-colors">
                                        <Share2 className="w-5 h-5" />
                                        <span>Share Story</span>
                                    </button>
                                </div>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Stories;
