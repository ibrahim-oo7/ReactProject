import { FETCH_ACTIVITY_DATA, FETCH_ACTIVITY_FAIL, FETCH_ACTIVITY_SUCCESS, FETCH_BLOG_POSTS, FETCH_BLOG_POSTS_FAIL, FETCH_BLOG_POSTS_SUCCESS, FETCH_COURSES, FETCH_COURSES_FAIL, FETCH_COURSES_SUCCESS, FETCH_DASHBOARD_DATA, FETCH_DASHBOARD_FAIL, FETCH_DASHBOARD_SUCCESS, UPDATE_STATS } from "../actions/types";


const initialState = {
  loading: false,
  stats: {
    completeCourse: 0,
    inProgressCourse: 0,
    upcoming: 0
  },
  progress: [],
  activity: {
    lastMonthWeekly: [],
    lastYearMonthly: [],
    weeklyLearning: []
  },
  courses: [],
  blogPosts: [],
  user: {
    name: '',
    email: ''
  },
  error: null
};
export default function dashboardReducer(state=initialState,action){
    switch(action.type){
        case FETCH_DASHBOARD_DATA:
        case FETCH_ACTIVITY_DATA:
        case FETCH_COURSES:
        case FETCH_BLOG_POSTS:
            return{
                ...state,
                loading:true,
                error:null
            }
        case FETCH_DASHBOARD_SUCCESS:
            return{
                ...state,
                loading:false,
                stats:action.payload.stats,
                progress:action.payload.progress,
                user:action.payload.user,
                error:null
            };
        case FETCH_ACTIVITY_SUCCESS:
        return {
            ...state,
            loading: false,
            activity: action.payload,
            error: null
        };
        case FETCH_COURSES_SUCCESS:
            return{
                ...state,
                loading:false,
                courses:action.payload,
                error:null
            };
        case FETCH_BLOG_POSTS_SUCCESS:
            return{
                ...state,
                loading:false,
                blogPosts:action.payload,
                error:null
            }; 
        case FETCH_DASHBOARD_FAIL:
        case FETCH_ACTIVITY_FAIL:
        case FETCH_COURSES_FAIL:
        case FETCH_BLOG_POSTS_FAIL:
            return{
                ...state,
                loading:false,
                error:action.payload
            };
        case UPDATE_STATS:
            return{
                ...state,
                stats:{
                    ...state.stats,
                    ...action.payload
                }
            }
        default:
            return state; 
    }
}