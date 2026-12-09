export interface ApickOptions {
	/** 에이픽 인증키. 생략하면 APICK_API_KEY 환경변수를 씁니다. */
	apiKey?: string;
	/** true 이면 요금이 차감되지 않는 고정 응답(/test)으로 호출합니다. */
	test?: boolean;
	baseUrl?: string;
	timeoutMs?: number;
}
export interface PollOptions extends ApickOptions { intervalMs?: number; waitTimeoutMs?: number; format?: "pdf" | "json"; }
export interface ApickResponse<T = Record<string, unknown>> {
	data: T;
	api: { success: boolean; cost: number; ms?: number; pl_id?: number };
}
export interface ApickPdfResult { status: number; contentType: string; buffer: Buffer; }
export interface ApickWaiting { status: 202; waiting: true; retryAfter: number | null; data: unknown; api?: unknown; }
export class ApickError extends Error {
	status: number;
	code: string | null;
	response: unknown;
}

export interface JsonToExcelInput {
	/** 변환할 데이터 목록. 객체 배열 또는 2차원 배열 (2차원 배열은 모든 행의 열 개수가 같아야 함) */
	data_list: string;
	/** 엑셀 시트 이름 */
	sheet_name?: string;
}
/** JSON 데이터 엑셀 변환 */
export function jsonToExcel(input: JsonToExcelInput, options?: ApickOptions): Promise<ApickResponse>;

export interface Base64ToImageInput {
	/** 이미지 base64 문자열 (data:image/타입;base64, 접두어 허용) */
	base64: string;
}
/** base64 이미지 변환 */
export function base64ToImage(input: Base64ToImageInput, options?: ApickOptions): Promise<ApickResponse>;

export interface ApickClient {
	jsonToExcel(input: JsonToExcelInput, options?: ApickOptions): Promise<ApickResponse>;
	base64ToImage(input: Base64ToImageInput, options?: ApickOptions): Promise<ApickResponse>;
}
export function createClient(defaults?: ApickOptions): ApickClient;
declare const main: typeof jsonToExcel;
export default main;
