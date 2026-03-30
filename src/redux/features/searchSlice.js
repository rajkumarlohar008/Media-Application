import { createSlice } from "@reduxjs/toolkit";

const SearchSlice = createSlice({
    name:'search',
    initialState:{
        query:'',
        activeTab:'Photos',
        results:[],
        loading:false,
        error:null
    },
    reducers:{
        setQuery(state,action){
            state.query = action.payload
        },
        setActiveTab(state,action){
            state.activeTab = action.payload
        },
        setLoading(state){
            state.loading = true;
            state.error = null;
        },
        setResults(state,action){
            state.results = action.payload
            state.loading = false
        },
        setError(state,action){
            state.error = action.payload
            state.loading = false
        },
        clearResult(state){
            state.results = []
        }
    }
})

export const {setQuery, setActiveTab , setLoading , setResults , setError} = SearchSlice.actions
export default SearchSlice.reducer;