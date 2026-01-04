import image from '../../images/Discussion/image.png';
import {Section} from './styles';

const Discussion = ({
    title = "Smart Preview & ",
    highlightText = "Validation",
    description = "Teachers can review and regenerate AI-suggested questions in a secure environment. This ensures every final assessment meets specific standards for accuracy and rigor before printing."
}) => {

    return (
        <Section>
        <div className="Container">
            <div className="Wrapper">
                <div className="ImageWrapper">
                    <img src={image} alt="call" />
                </div>
                <div className="TextWrapper">
                    <h2>{title} <span>{highlightText}</span></h2>
                    <p>{description}</p>
                </div>
            </div>
        </div>
    </Section>
    );
};  

export default Discussion;