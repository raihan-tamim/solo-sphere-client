import { Link, NavLink } from 'react-router-dom'
import logoImg from '../../assets/logo.png'
import useAuth from '../../Hooks/useAuth'

const Nav = () => {
    const { logOut, user } = useAuth()

    const handleLogOut = () => {
        logOut()
            .then(() => {
                console.log('logout')
            }).catch((error) => {
                console.log(error)
            })
    }
    return (
        <div className='navbar bg-base-100 shadow-sm container px-4 mx-auto'>
            <div className='flex-1'>
                <div className='flex gap-2 items-center'>
                    <img className='w-auto h-7' src={logoImg} alt='' />
                    <span className='font-bold'>SoloSphere</span>
                </div>
            </div>
            <div className='flex-none'>
                <ul className='menu menu-horizontal px-2 '>
                    <li>
                        <Link to='/' className='btn mr-2'>Home</Link >
                    </li>
                    <li>
                        <Link to='/all-jobs' className='btn mr-2'>All jobs</Link >
                    </li>

                    <li>
                        {
                            !user &&  <Link className='btn' to='/login'>Login</Link >
                        }
                    </li>
                </ul>

                <div className='dropdown dropdown-end z-50'>
                    <div
                        tabIndex={0}
                        role='button'
                        className='btn btn-ghost btn-circle avatar'
                    >
                        <div className='w-10 rounded-full' title=''>
                            <img
                                referrerPolicy='no-referrer'
                                alt='User Profile Photo'
                                src={user?.photoURL} 
                            />
                        </div>
                    </div>
                    <ul
                        tabIndex={0}
                        className='menu menu-sm dropdown-content mt-3 z-[1] p-2 shadow bg-base-100 rounded-box w-52'
                    >
                        <li>
                            <NavLink to='/add-job'>Add Job</NavLink>
                        </li>
                        <li>
                            <NavLink to='/bid-request'>Bid Requests</NavLink>
                        </li>
                        <li>
                            <NavLink to='/my-posted-jobs'>My Posted Jobs</NavLink>
                        </li>
                        <li>
                            <NavLink to='/my-bids'>My Bids</NavLink>
                        </li>
                        
                        <li className='mt-2'>
                            <button onClick={handleLogOut} className='bg-gray-200 block text-center'>Logout</button>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default Nav