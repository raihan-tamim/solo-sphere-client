import { useLoaderData } from "react-router-dom"
import useAuth from "../Hooks/useAuth";
import { useForm } from "react-hook-form";
import { useState } from "react";
import DatePicker from "react-datepicker"
import "react-datepicker/dist/react-datepicker.css";
import toast from "react-hot-toast";
import useAxiosSecure from "../Hooks/useAxiosSecure";
import Swal from "sweetalert2";


const JobDetails = () => {
    const axiosSecure = useAxiosSecure();
    const [startDate, setStartDate] = useState(new Date());
    const { user } = useAuth()
    const job = useLoaderData();

    const { category, deadline, description, jobTitle, max_price, min_price, email, _id } = job;
    const jobDeadline = new Date(deadline);

    const { register, handleSubmit } = useForm()

    const onSubmit = (data, e) => {
        if (data.price < min_price) return toast.error(`Minimum biding price ${min_price}`)
        if (startDate >= jobDeadline) {
            return toast.error(`Bid deadline must be on or before ${jobDeadline.toLocaleDateString()}`)
        }
        const bids = {
            price: data.price,
            comment: data.comment,
            bidder_email: data.email,
            bidingDeadline: startDate,
            jobTitle: jobTitle,
            category: category,
            status: 'pending',
            buyer_email: email,
            jobId: _id
        }
        axiosSecure.post('/bids', bids)
            .then(res => {
                console.log(res.data)
                if (res.data.insertedId) {
                    toast.success('Your bid has been applied')
                    e.target.reset()
                }
            })
            .catch(err =>
                Swal.fire({
                    icon: 'error',
                    title: err.response.data.message
                })
            )
    }

    return (
        <div className='flex flex-col md:flex-row justify-around gap-5 py-12  items-center min-h-[calc(100vh-306px)] md:max-w-screen-xl mx-auto '>
            {/* Job Details */}
            <div className='flex-1  px-4 py-7 bg-white rounded-md shadow-md md:min-h-[350px]'>
                <div className='flex items-center justify-between'>
                    <span className='text-sm font-light text-gray-800 '>
                        Deadline: {jobDeadline.toLocaleDateString()}
                    </span>
                    <span className='px-4 py-1 text-xs text-blue-800 uppercase bg-blue-200 rounded-full '>
                        {category}
                    </span>
                </div>

                <div>
                    <h1 className='mt-2 text-3xl font-semibold text-gray-800 '>
                        {jobTitle}
                    </h1>

                    <p className='mt-2 text-lg text-gray-600 '>
                        {description}
                    </p>
                    <p className='mt-6 text-sm font-bold text-gray-600 my-4'>
                        Buyer Details:
                    </p>
                    <div className='flex items-center gap-5'>
                        <div className='rounded-full object-cover overflow-hidden w-14 h-14'>

                        </div>
                        <div>
                            <p className='mt-2 text-sm  text-gray-600 '>Name: Buyer_Name</p>
                            <p className='mt-2 text-sm  text-gray-600 '>
                                Email: {email}
                            </p>
                        </div>

                    </div>
                    <p className='mt-6 text-lg font-bold text-gray-600 '>
                        Range: ${min_price} - ${max_price}
                    </p>
                </div>
            </div>
            {/* Place A Bid Form */}
            <section className='p-6 w-full  bg-white rounded-md shadow-md flex-1 md:min-h-[350px]'>
                <h2 className='text-lg font-semibold text-gray-700 capitalize '>
                    Place A Bid
                </h2>

                <form onSubmit={handleSubmit(onSubmit)}>
                    <div className='grid grid-cols-1 gap-6 mt-4 sm:grid-cols-2'>
                        <div>
                            <label className='text-gray-700 ' htmlFor='price'>
                                Price
                            </label>
                            <input
                                type="number"
                                {...register('price', { required: true })}
                                className='block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md   focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40  focus:outline-none focus:ring'
                            />
                        </div>

                        <div>
                            <label className='text-gray-700 ' htmlFor='emailAddress'>
                                Email Address
                            </label>
                            <input
                                {...register('email')}
                                defaultValue={user?.email}
                                readOnly
                                className='block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md   focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40  focus:outline-none focus:ring'
                            />
                        </div>

                        <div>
                            <label className='text-gray-700 ' htmlFor='comment'>
                                Comment
                            </label>
                            <input
                                {...register('comment', { required: true })}
                                type='text'
                                className='block w-full px-4 py-2 mt-2 text-gray-700 bg-white border border-gray-200 rounded-md   focus:border-blue-400 focus:ring-blue-300 focus:ring-opacity-40  focus:outline-none focus:ring'
                            />
                        </div>
                        <div className='flex flex-col gap-2 '>
                            <label className='text-gray-700'>Deadline</label>
                            {/* Date Picker Input Field */}

                            <DatePicker
                                className="border border-gray-300 p-2 rounded-md w-full"
                                selected={startDate} onChange={(date) => setStartDate(date)} />;
                        </div>
                    </div>

                    <div className='flex justify-end mt-6'>
                        <button
                            type='submit'
                            className='px-8 py-2.5 leading-5 text-white transition-colors duration-300 transform bg-gray-700 rounded-md hover:bg-gray-600 focus:outline-none focus:bg-gray-600'
                        >
                            Place Bid
                        </button>
                        
                    </div>
                    <p className="text-gray-700 font-bold">Note: You can bid on a job only once</p>
                </form>
            </section>
        </div>
    )
}

export default JobDetails