export interface ApidogModel {
    category?: string;
    /**
     * yyyy-MM-dd
     */
    fromDate?: string;
    status?: string;
    title?: string;
    /**
     * yyyy-MM-dd
     */
    toDate?: string;
    [property: string]: any;
}

curl --location --request GET 'https://test.ebila.ai/api/v1/news/events?fromDate&toDate=&category&status&title'
{
    "data": {
        "content": [
            {
                "id": 1,
                "titleVi": "chao xinnnnnnnnnnnnn",
                "titleEn": "hole",
                "category": "ABC",
                "status": "TODO",
                "speaker": "Nguy Hong Long",
                "imageUrl": "abc",
                "content": null,
                "createdAt": 1780717589000,
                "updatedAt": 1780717654000,
                "startDate": 1781049600000,
                "endDate": 1781222400000,
                "location": "Ha noi",
                "descriptionVi": "hehe",
                "descriptionEn": "haha"
            }
        ],
        "pageable": {
            "pageNumber": 0,
            "pageSize": 20,
            "sort": {
                "empty": true,
                "sorted": false,
                "unsorted": true
            },
            "offset": 0,
            "paged": true,
            "unpaged": false
        },
        "last": true,
        "totalPages": 1,
        "totalElements": 1,
        "size": 20,
        "number": 0,
        "sort": {
            "empty": true,
            "sorted": false,
            "unsorted": true
        },
        "first": true,
        "numberOfElements": 1,
        "empty": false
    },
    "errorCode": "SUCCESS",
    "message": null,
    "requestId": null,
    "success": true
}