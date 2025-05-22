import React from 'react'
import SubscribtionCard from './SubscribtionCard';
import { ExamSubCategories } from '../../../api/types/exams';

type Props = {
    finded: ExamSubCategories;
}

const MainContents: React.FC<Props> = ({ finded }) => {

    // const hasContent = finded && finded?.inners && finded?.inners?.length > 0 ? finded.inners : [];

    // State for content-based active category tracking
    // const [active, setActive] = React.useState<{ [key: number]: number | null }>({});

    // const handleCategoryChange = (contentId: number, categoryId: number | null) => {
    //     setActive((prev) => ({
    //         ...prev,
    //         [contentId]: prev[contentId] === categoryId ? categoryId : categoryId,
    //     }));
    // }

    return (
        finded?.hasActiveSubscription ? (
            <section className='main-contents-wrapper'>
               <h1>inner category alt! and subscribtion!</h1>
            </section>
        ) : (
            <SubscribtionCard />
        )
    )
}

export default MainContents;


//  {hasContent?.map((content: Inners) => (
//                     <div key={content.id} className='content'>
//                         <div className="top-title-main">
//                             <h2 className='content-name'>{content.name}</h2>
//                             <div className="right-category">
//                                 {content?.category && content.category.length > 0 && (
//                                     content.category.map((c: CategoryForInners) => (
//                                         <p
//                                             key={c.id}
//                                             style={{ color: active[content.id] === c.id ? "#062151" : "" }}
//                                             className={`category-title ${active[content.id] === c.id ? "active-category" : ""}`}
//                                             onClick={() => handleCategoryChange(content.id, c.id)}
//                                         >
//                                             {c.category_name}
//                                         </p>
//                                     ))
//                                 )}
//                             </div>
//                         </div>

//                         <div className="container-for-content">
//                             {/* baxilacaq */}
//                         </div>
//                     </div>
//                 ))}