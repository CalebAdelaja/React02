import ReactMarkdown from 'react-markdown'
import Loader from '../ui/loader'

const Recipe = (props) => {
    if (props.isLoading) {
        return <Loader />
    }

    return (
        <>
        {props.recipe && <section className="recipe-container">
            <h2>ChefClaude Recommendation:</h2>
            <div className="recipe-content">
                <ReactMarkdown>{props.recipe}</ReactMarkdown>
            </div>
        </section>}
        </>
    )
}

export default Recipe
