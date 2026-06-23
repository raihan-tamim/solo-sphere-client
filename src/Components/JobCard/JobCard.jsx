import { Link } from "react-router-dom";


const JobCard = ({job}) => {
    const {category, deadline, description,jobTitle, max_price, min_price, _id} = job;
    const jobDeadline = new Date(deadline);

    return (
        <Link to={`/job-details/${_id}`} className='w-full max-w-sm px-4 py-6 bg-white rounded-md shadow-md hover:scale-[1.05] transition-all'>
            <div className='flex items-center justify-between'>
                <span className='text-xs font-light text-gray-800 '>
                    Deadline: {jobDeadline.toLocaleDateString()}
                </span>
                <span className='px-3 py-1 text-[8px] text-blue-800 uppercase bg-blue-200 rounded-full '>
                    {category}
                </span>
            </div>
            <div>
                <h1 className='mt-2 text-lg font-semibold text-gray-800 '>
                    {jobTitle}
                </h1>

                <p title={description} className='mt-2 text-sm text-gray-600 '>
                    {description.slice(0, 20)}...
                </p>
                <p className='mt-2 text-sm font-bold text-gray-600 '>
                    Range: ${min_price} - ${max_price}
                </p>
            </div>
        </Link>
    )
}

export default JobCard