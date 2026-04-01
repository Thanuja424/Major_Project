export const CourseraLocators = {
    home: {
        searchInput: 'What do you want to learn?'
       },
    search: {
        resultsList: '[data-testid="search-results-list"]', //search bar for languages
        courseCard: '.cds-ProductCard-content', 
        filterLabel: '.cds-checkboxAndRadio-labelContent'// it is used to extract the languages and levels available in the filter 
        
    }
};