import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import 'react-tabs/style/react-tabs.css';
import useAxios from "../../Hooks/useAxios";
import { useQuery } from "@tanstack/react-query";
import JobCard from "../../Components/JobCard/JobCard";


const BrowsJob = () => {
    const axiosInstance = useAxios()

    const { data: jobs = [] } = useQuery({
        queryKey: ['jobs'],
        queryFn: async () => {
            const res = await axiosInstance.get('/jobs')
            return res.data;
        }
    })
    const webJobs = jobs.filter(job => job.category === 'Web Development').slice(0, 4)
    const marketingJobs = jobs.filter(job => job.category === "Digital Marketing").slice(0, 4)
    const designJobs = jobs.filter(job => job.category === 'Graphics Design').slice(0, 4)
    return (
        <div className="flex flex-col items-center w-full my-12">
            <h1 className="text-3xl font-bold">Browse Jobs By Categories</h1>
            <p className="my-6 w-1/2 text-center text-gray-500">Three categories available for the time being. They are Web Development, Graphics Design and Digital Marketing. Browse them by clicking on the tabs below.</p>
            <div className="w-full">
                <Tabs>
                    <TabList>
                        <Tab>Web development</Tab>
                        <Tab>Digital marketing</Tab>
                        <Tab>Graphic design</Tab>
                    </TabList>

                    <TabPanel>
                        <div className="gap-8 grid grid-cols-2 md:grid-cols-4">
                            {
                                webJobs.map(job => <JobCard key={job._id} job={job}></JobCard>)
                            }
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <div className="gap-8 grid grid-cols-2 md:grid-cols-4">
                            {
                                marketingJobs.map(job => <JobCard key={job._id} job={job}></JobCard>)
                            }
                        </div>
                    </TabPanel>

                    <TabPanel>
                        <div className="gap-8 grid grid-cols-2 md:grid-cols-4">
                            {
                                designJobs.map(job => <JobCard key={job._id} job={job}></JobCard>)
                            }
                        </div>
                    </TabPanel>
                </Tabs>
            </div>
        </div>
    );
};

export default BrowsJob;