import React from 'react'
import { ExamSubCategories } from '../../../../api/types/exams'
import Loader from '../../../../ui/Loader';
import { useTests } from '../../../../hooks/requests/helpers/examInners/useTests';
import { useSelector } from 'react-redux';
import { TestsCategories, TestsCategoriesItems, TestsDataInterface } from '../../../../api/types/examinners/tests';
import ButtonComponent from '../../../../ui/ButtonComponent';
import { formatSecondsToReadableTime } from '../../../start_test/testinner/ConvertDuration';

interface Props {
    finded: ExamSubCategories;
}

const Tests: React.FC<Props> = ({ finded }) => {
    const lang = useSelector((state: any) => state.selectedLanguage.selectedLanguage);

    const { TestsLoading, hasTestsData, InvalidateTests } = useTests(finded?.slug[lang as keyof typeof finded.slug]);

    const [activeType, setActiveType] = React.useState<number | null>(null);

    React.useEffect(() => {
        InvalidateTests("tests_maincontent_key");
    }, []);

    const selectedItem = React.useMemo(() => {
        return hasTestsData?.find((data) => data.type === activeType) || null;
    }, [hasTestsData, activeType]);

    const categories = selectedItem?.categories && selectedItem?.categories?.length > 0 ? selectedItem?.categories : [];

    const [selectedCategory, setSelectedCategory] = React.useState<number | null>(null);

    React.useEffect(() => {
        if (
            hasTestsData &&
            hasTestsData.length > 0 &&
            selectedCategory === null &&
            activeType === null
        ) {
            const firstItem = hasTestsData[0];
            setActiveType(firstItem?.type || 0);
            setSelectedCategory(firstItem?.categories?.[0]?.category_id || 0);
        }
    }, [hasTestsData]);


    const selectedCategoryData = React.useMemo(() => {
        if (!selectedItem || !selectedCategory) return null;

        return selectedItem.categories.find(
            (cat: TestsCategories) => cat.category_id === selectedCategory
        );
    }, [selectedItem, selectedCategory]);


    if (!finded || TestsLoading) return <Loader />;

    return (
        <section className='tests'>
            <div className='top-title-main'>
                <h2 className='content-name'>Testlər</h2>
                <div className="right-category">
                    {hasTestsData?.map((item: TestsDataInterface) => (
                        <p
                            key={item.type}
                            className={`category-title ${activeType === item.type ? "active-category" : ""}`}
                            onClick={() => setActiveType(item?.type)}
                            style={{ color: activeType === item?.type ? "#062151" : "" }}
                        >
                            {item.type_name}
                        </p>
                    ))}
                </div>
            </div>

            <div className='container-for-content_video'>
                <div className="left">
                    <h6 className="cat-title">{selectedItem?.type_name || ""} üzrə</h6>
                    <div className="video-titles">
                        {categories?.map((item: TestsCategories) => (
                            <span
                                onClick={() => setSelectedCategory(item?.category_id)}
                                className={`item-title ${selectedCategory === item?.category_id ? 'selected' : ''}`}
                                key={item?.category_id}
                            >
                                {item?.category_title}
                            </span>
                        ))}
                    </div>
                </div>
                <div className="right-test-content">
                    {selectedCategoryData && selectedCategoryData?.items && selectedCategoryData?.items?.length > 0 ? (
                        selectedCategoryData?.items?.map((testItem: TestsCategoriesItems) => (
                            <div className="item-test" key={testItem?.id}>
                                <div className="top-article">
                                    <span>{testItem?.title}</span>
                                    <div className="article">
                                        <h2>{testItem?.subtitle}</h2>
                                        <p>{testItem?.megasubtitle}</p>
                                    </div>
                                </div>
                                <div className="question-count-and-time">
                                    <div className="item-tag">
                                        <img src="/ggg.svg" alt="question" />
                                        <p>Sual sayı: {testItem?.questions_count || 0}</p>
                                    </div>
                                    <div className="item-tag">
                                        <img src="/fff.svg" alt="question" />
                                        {formatSecondsToReadableTime(testItem?.duration)}
                                    </div>
                                </div>
                                <ButtonComponent
                                    title='İndi başla'
                                    icon='/doble.svg'
                                    href={
                                        `/imtahanlar/kateqoriyalar/${lang}/${finded?.slug[lang as keyof typeof finded.slug]}/teste-basla/${testItem?.slug[lang as keyof typeof testItem.slug]}`
                                    }
                                    style={{ width: "100%" }}
                                />
                            </div>
                        ))
                    ) : null}
                </div>
            </div>

        </section>
    )
}

export default Tests