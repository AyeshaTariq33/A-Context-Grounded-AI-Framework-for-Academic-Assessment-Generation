import { ExploreSection } from './styles';
import colorPallet from '../../images/Explore/color-palette.png';
import book from '../../images/Explore/Book.png';
import Card1 from '../../images/Explore/card 1.png';
import Card3 from '../../images/Explore/crad 3.png';
import globe from '../../images/Explore/globe.png';
import shelf from '../../images/Explore/Rectangle.png';


const Explore = () => {
    return(
        <ExploreSection>
            <div className='container'>
                <div className="SectionHeader">
                    <h2>Generate Exam</h2>
                </div>

                <div className='link'>
                    <div className='info'>
                        <img src={colorPallet} alt='color pallete' />
                        <p>Class 9th</p>
                    </div>
                    <div className='info'>
                        <a href='.'>SEE ALL</a> 
                        <a href='.' className='arrow'>→</a>
                    </div>
                </div>
                {/*book Rack 1*/}
                <div className="bookRack">
                    <div className="shelf">
                        <img src={shelf} alt='shelf' />
                    </div>
                    <div className="books">
                        <img src={book} alt='Courses' className='courseBooks'/> 
                        <button className='btn btn-orange'>Mathematics</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-pink'>Physics</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-brown'>Chemistry</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-yellow'>Biology</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-dblue'>English</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-lblue'>Computer</button>
                        <img src={book} alt='Courses' className='courseBooks '/>
                        <button className='btn btn-ocean'>Urdu</button>
                        
                        
                        <div className="card">
                            <div className="card-image">
                                <img src={Card1} alt='Courses' />
                            </div>
                            <div className="card-content">
                                <h3>Integer id Orc Sed Ante Tincidunt</h3>
                                <p>Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.</p>
                                <div className="rating-price">
                                </div>
                                <button className="explore-btn">OTHER...</button>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='link'>
                    <div className='info'>
                    <img src={globe} alt='globe' />
                    <p>Class 10th</p>
                    </div>
                    <div className='info'>
                        <a href='.'>SEE ALL</a> 
                        <a href='.' className='arrow'>→</a>
                    </div>
                </div>

                {/*book Rack 2*/}
                <div className="bookRack">
                    <div className="shelf">
                        <img src={shelf} alt='shelf' />
                    </div>
                    <div className="books books3">
                        <img src={book} alt='Courses' className='courseBooks'/> 
                        <button className='btn btn-orange'>Computer</button>
                        
                        
                        <div className="card">
                            <div className="card-image">
                                <img src={Card3} alt='Courses' />
                            </div>
                            <div className="card-content">
                                <h3>Integer id Orc Sed Ante Tincidunt</h3>
                                <p>Cras convallis lacus orci, tristique tincidunt magna fringilla at faucibus vel.</p>
                                <div className="rating-price">
                                </div>
                                <button className="explore-btn">OTHER...</button>
                            </div>
                        </div>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-pink'>Mathematics</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-brown'>Physics</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-yellow'>Chemistry</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-dblue'>Biology</button>
                        <img src={book} alt='Courses' className='courseBooks'/>
                        <button className='btn btn-lblue'>English</button>
                        <img src={book} alt='Courses' className='courseBooks '/>
                        <button className='btn btn-ocean'>Urdu</button>
                        
                    </div>
                </div>

            </div>
        </ExploreSection>
    );
};

export default Explore;









