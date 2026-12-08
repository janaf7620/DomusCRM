import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api'
});

export function zaglavljeSaTokenom() {
  const token = localStorage.getItem('token');
  return { headers: { Authorization: 'Bearer ' + token } };
}

export function porukaGreske(greska) {
  if (greska.response && greska.response.data.poruka) {
    return greska.response.data.poruka;
  }
  return 'Server nije dostupan';
}

export default api;
