import { FETCH_ACTIVITY_DATA, FETCH_ACTIVITY_FAIL, FETCH_ACTIVITY_SUCCESS, FETCH_BLOG_POSTS, FETCH_BLOG_POSTS_FAIL, FETCH_BLOG_POSTS_SUCCESS, FETCH_COURSES, FETCH_COURSES_FAIL, FETCH_COURSES_SUCCESS, FETCH_DASHBOARD_DATA, FETCH_DASHBOARD_FAIL, FETCH_DASHBOARD_SUCCESS, UPDATE_STATS } from "./types";

const dashboardApi={
    getDashboardData:()=>
        Promise.resolve({
            data:{
                stats:{
                    completeCourse:28,
                    inProgressCourse:14,
                    upComing:91
                },
                progress:[
                    {name:'Web Design',progress:55},
                    {name:'Web Devlopment',progress:75},
                    {name:'Graphic Designer',progress:70},
                    {name:'Cyber security',progress:90},
                ],
                user:{
                    name:"aya",
                    email:"aya@Forminnova.com"
                }
            }
        }),
    
  
  getActivityData: () => Promise.resolve({
    data: {
      lastMonthWeekly: [
        { week: 'Week 1', hours: 12, score: 65 },
        { week: 'Week 2', hours: 15, score: 72 },
        { week: 'Week 3', hours: 18, score: 78 },
        { week: 'Week 4', hours: 14, score: 70 }
      ],
      lastYearMonthly: [
        { month: 'Jan', hours: 45, score: 75 },
        { month: 'Feb', hours: 52, score: 78 },
        { month: 'Mar', hours: 60, score: 82 },
        { month: 'Apr', hours: 55, score: 79 },
        { month: 'May', hours: 65, score: 85 },
        { month: 'Jun', hours: 70, score: 88 },
        { month: 'Jul', hours: 68, score: 87 },
        { month: 'Aug', hours: 75, score: 92 },
        { month: 'Sep', hours: 72, score: 90 },
        { month: 'Oct', hours: 78, score: 94 },
        { month: 'Nov', hours: 82, score: 96 },
        { month: 'Dec', hours: 85, score: 98 }
      ],
      weeklyLearning: [
        { day: 'Mon', hours: 2.5, completed: 4 },
        { day: 'Tue', hours: 3.0, completed: 5 },
        { day: 'Wed', hours: 2.0, completed: 3 },
        { day: 'Thu', hours: 3.5, completed: 6 },
        { day: 'Fri', hours: 2.0, completed: 3 },
        { day: 'Sat', hours: 4.0, completed: 7 },
        { day: 'Sun', hours: 1.5, completed: 2 }
      ]
    }
  }),

    getCourses: () => Promise.resolve({
        data: [
        { 
            id: 1,
            name: 'Design Basics',
            instructor: 'Lena Steiner',
            date: '18 Jan 2022',
            type: 'Design'
        },
        { 
            id: 2,
            name: 'UI/UX Principles',
            instructor: 'Lena Steiner',
            date: '18 Jan 2022',
            type: 'Design'
        },
        { 
            id: 3,
            name: 'Advanced Design',
            instructor: 'Natali Craig',
            date: '14 Jan 2022',
            type: 'Design'
        }
        ]
  }),

  getBlogPosts: () => Promise.resolve({
    data: [
      {
        id: 1,
        title: 'Building your API Stack',
        description: 'The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.',
        category: 'Technology'
      },
      {
        id: 2,
        title: 'Become Android Developer',
        description: 'The rise of RESTful APIs has been met by a rise in tools for creating, testing, and managing them.',
        category: 'Development'
      },
      {
        id: 3,
        title: 'Collaboration = better designer',
        description: 'Collaboration can make our teams stronger, and our individual designs better.',
        category: 'Design'
      }
    ]
  })
};
export const fetchDashboardData=()=>
    async(dispatch)=>{
        try{
            dispatch({type:FETCH_DASHBOARD_DATA});
            const response=await dashboardApi.getDashboardData();

            dispatch({type:FETCH_DASHBOARD_SUCCESS,payload:response.data});
        }catch(error){
            dispatch({
                type:FETCH_DASHBOARD_FAIL,
                payload:error.message
            })
        }
    };
export const fetchActivityData=()=>
    async(dispatch)=>{
        try{
            dispatch({
                type:FETCH_ACTIVITY_DATA,
            })
            const response=await dashboardApi.getActivityData();
            dispatch({type:FETCH_ACTIVITY_SUCCESS,payload:response.data})
        }catch(error){
            dispatch({
                type:FETCH_ACTIVITY_FAIL,payload:error.message
            })
        }
    };
export const fetchCoursesData=()=>
    async(dispatch)=>{
        try{
            dispatch({
                type:FETCH_COURSES,
            })
            const response=await dashboardApi.getCourses();
            dispatch({type:FETCH_COURSES_SUCCESS,payload:response.data})
        }catch(error){
            dispatch({
                type:FETCH_COURSES_FAIL,payload:error.message
            })
        }
    }; 

export const fetchBlogPosts=()=>
    async(dispatch)=>{
        try{
            dispatch({
                type:FETCH_BLOG_POSTS,
            })
            const response=await dashboardApi.getBlogPosts();
            dispatch({type:FETCH_BLOG_POSTS_SUCCESS,payload:response.data})
        }catch(error){
            dispatch({
                type:FETCH_BLOG_POSTS_FAIL,payload:error.message
            })
        }
    };
export const updateStats=(stats)=>
    (dispatch)=>{
        dispatch({type:UPDATE_STATS,payload:stats})
    };         

