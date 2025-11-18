import axios from 'axios';

export const getCustomerListData = () => {
    return axios.get('assets/samplejson/customerlist.json');
};

export const getCustomerDetailData = (id) => {
    return axios.get(`assets/samplejson/customer${id}.json`);
};