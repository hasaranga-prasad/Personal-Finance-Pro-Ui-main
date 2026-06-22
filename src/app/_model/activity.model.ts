export interface activities {
  id: number;
  activityDate: string;
  amount: number;
  createdDate: string;
  category: {
    id: number;
    categoryName: string;
  };
  subCategory: {
    id: number;
    subCategoryName: string;
  };
  activityType: {
    id: number;
    activityName: string;
  };

}

export interface incomeCategory {
  category_id: number;
  category_name: string;
  total: number;
}

export interface expensesCategory {
  category_id: number;
  category_name: string;
  total: number;
}

export interface getAllActivities {
  userId: number;
  startDate: string;
  endDate: string;
}

export interface getActivity{
  userId:any;
  activityId: any;
}

export interface getIncomeList{
  userId:any;
  startDate:string;
  endDate:string;
}

export interface getExpensesList{
  userId:any;
  startDate:string;
  endDate:string;
}

export interface subCategoryList {
  categoryId: number
}

export interface categoryList {
  activityTypeId: number
}

export interface createActivity {
  amount: any;
  activityDate: any;
  subCategoryId: any;
  userId: string | null;
  categoryId: any;
  activityTypeId: any
}

export interface updateActivity {
  activityId: string | null
  amount: any;
  activityDate: any;
  subCategoryId: any;
  userId: any;
  categoryId: any;
  activityTypeId: any
}
