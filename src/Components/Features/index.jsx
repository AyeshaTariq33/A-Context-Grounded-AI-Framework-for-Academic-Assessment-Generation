import billingIcon from '../../images/FeaturesSection/billing-icon.png';
import schedulingIcon from '../../images/FeaturesSection/calender.png';
import trackingIcon from '../../images/FeaturesSection/users.png';

import {FeaturesSection} from './styles';

const FeaturesComponent = ({
  mainTitle = "All-In-One",
  highlightTitle = "Software.",
  description = "Paper Weaver is an end-to-end exam generation platform that enables educators to upload curriculum resources, intelligently automate question drafting, and produce professionally formatted exam papers and answer keys in a single, unified workflow.",
  feature1Title = "Smart Content Retrieval",
  feature1Description = "Simply upload your PDFs or notes. Our AI technology scans your specific curriculum to ensure questions are relevant and accurate.",
  feature2Title = "Automated Formatting",
  feature2Description = "No more manual alignment. Generate professionally formatted PDFs and Word documents ready for immediate printing.",
  feature3Title = "Customizable Rigor",
  feature3Description = "Choose the difficulty, question types (MCQs, Short, Long), and Bloom’s Taxonomy levels to match your classroom needs."
}) => {

  return (
    <FeaturesSection>
      <div className="Container">
        <div className="SectionHeader">
          <h2>
            <span className="all-in-one">{mainTitle}</span>{' '}
            <span className="cloud-software">{highlightTitle}</span>
          </h2>
          <p>{description}</p>
        </div>
        
        <div className="FeaturesFlex">
          <div className="FeatureCard">
            <div className="IconWrapper billing">
              <img src={billingIcon} alt="Billing Icon" />
            </div>
            <div className="FeatureContent">
              <h3>{feature1Title}</h3>
              <p>{feature1Description}</p>
            </div>
          </div>
            
          <div className="FeatureCard">
              <div className="IconWrapper scheduling">
                <img src={schedulingIcon} alt="Scheduling Icon" />
              </div>
              <div className="FeatureContent">
                <h3>{feature2Title}</h3>
                <p>{feature2Description}</p>
              </div>
          </div>
            
          <div className="FeatureCard">
              <div className="IconWrapper tracking">
                <img src={trackingIcon} alt="Customer Tracking Icon" />
              </div>
              <div className="FeatureContent">
                <h3>{feature3Title}</h3>
                <p>{feature3Description}</p>
              </div>
          </div>

        </div>
      </div>
    </FeaturesSection>
  );
};

export default FeaturesComponent;