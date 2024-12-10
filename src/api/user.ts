import http from '@/utils/http';

export function getUserInfo() {
	return http.get('/getUserInfo');
}
