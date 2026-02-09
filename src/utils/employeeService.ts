import type { Employee, EmployeeFormData, EmployeeQueryParams, PaginationState, Division } from '../types';
import { getStorageItem, setStorageItem, STORAGE_KEYS } from './storage';

const ITEMS_PER_PAGE = 10;

function generateId(): string {
    return crypto.randomUUID ? crypto.randomUUID() : `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

export const DIVISIONS: Division[] = [
    { id: 'div-001', name: 'Mobile Apps' },
    { id: 'div-002', name: 'QA' },
    { id: 'div-003', name: 'Full Stack' },
    { id: 'div-004', name: 'Backend' },
    { id: 'div-005', name: 'Frontend' },
    { id: 'div-006', name: 'UI/UX Designer' },
];

export function getDivisionById(id: string): Division | undefined {
    return DIVISIONS.find((d) => d.id === id);
}

function seedInitialData(): Employee[] {
    const initialEmployees: Employee[] = [
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=agus', name: 'Agus Santoso', phone: '+62 812-3456-7890', division: DIVISIONS[3], position: 'Senior Backend Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=budi', name: 'Budi Pratama', phone: '+62 813-4567-8901', division: DIVISIONS[2], position: 'Full Stack Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=citra', name: 'Citra Dewi', phone: '+62 814-5678-9012', division: DIVISIONS[5], position: 'UI/UX Designer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=dwi', name: 'Dwi Hartono', phone: '+62 815-6789-0123', division: DIVISIONS[0], position: 'Mobile Apps Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=eka', name: 'Eka Putri', phone: '+62 816-7890-1234', division: DIVISIONS[4], position: 'Frontend Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=fajar', name: 'Fajar Rahman', phone: '+62 817-8901-2345', division: DIVISIONS[3], position: 'Backend Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=gita', name: 'Gita Sari', phone: '+62 818-9012-3456', division: DIVISIONS[4], position: 'Frontend Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=hendra', name: 'Hendra Wijaya', phone: '+62 819-0123-4567', division: DIVISIONS[1], position: 'QA Engineer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=indra', name: 'Indra Kusuma', phone: '+62 821-1234-5678', division: DIVISIONS[1], position: 'QA Lead' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=joko', name: 'Joko Susilo', phone: '+62 822-2345-6789', division: DIVISIONS[2], position: 'Full Stack Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=kartika', name: 'Kartika Sari', phone: '+62 823-3456-7890', division: DIVISIONS[5], position: 'Senior UI/UX Designer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=lukman', name: 'Lukman Hakim', phone: '+62 824-4567-8901', division: DIVISIONS[0], position: 'iOS Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=maya', name: 'Maya Anggraini', phone: '+62 825-5678-9012', division: DIVISIONS[0], position: 'Android Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=nurul', name: 'Nurul Hidayat', phone: '+62 826-6789-0123', division: DIVISIONS[3], position: 'Backend Developer' },
        { id: generateId(), image: 'https://i.pravatar.cc/150?u=oscar', name: 'Oscar Pramana', phone: '+62 827-7890-1234', division: DIVISIONS[4], position: 'Senior Frontend Developer' },
    ];

    setStorageItem(STORAGE_KEYS.EMPLOYEES, initialEmployees);
    return initialEmployees;
}

export function getAllEmployees(): Employee[] {
    const employees = getStorageItem<Employee[]>(STORAGE_KEYS.EMPLOYEES);

    if (!employees || employees.length === 0 || !employees[0].division) {
        return seedInitialData();
    }

    return employees;
}

export function getEmployees(params: EmployeeQueryParams): {
    employees: Employee[];
    pagination: PaginationState;
} {
    const allEmployees = getAllEmployees();
    const { page, search, divisionId } = params;

    let filteredEmployees = allEmployees;

    if (divisionId) {
        filteredEmployees = filteredEmployees.filter(
            (emp) => emp.division.id === divisionId
        );
    }

    if (search) {
        filteredEmployees = filteredEmployees.filter(
            (emp) => emp.name.toLowerCase().includes(search.toLowerCase())
        );
    }

    const totalItems = filteredEmployees.length;
    const totalPages = Math.ceil(totalItems / ITEMS_PER_PAGE);
    const currentPage = Math.max(1, Math.min(page, totalPages || 1));
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    const endIndex = startIndex + ITEMS_PER_PAGE;

    const paginatedEmployees = filteredEmployees.slice(startIndex, endIndex);

    return {
        employees: paginatedEmployees,
        pagination: {
            currentPage,
            totalPages,
            totalItems,
            itemsPerPage: ITEMS_PER_PAGE,
        },
    };
}

export function getEmployeeById(id: string): Employee | null {
    const employees = getAllEmployees();
    return employees.find((emp) => emp.id === id) || null;
}

export function createEmployee(data: EmployeeFormData): Employee {
    const employees = getAllEmployees();
    const division = getDivisionById(data.divisionId);

    const newEmployee: Employee = {
        id: generateId(),
        image: data.image || `https://i.pravatar.cc/150?u=${Date.now()}`,
        name: data.name,
        phone: data.phone,
        division: division || DIVISIONS[0],
        position: data.position,
    };

    employees.unshift(newEmployee);
    setStorageItem(STORAGE_KEYS.EMPLOYEES, employees);

    return newEmployee;
}

export function updateEmployee(id: string, data: EmployeeFormData): Employee | null {
    const employees = getAllEmployees();
    const index = employees.findIndex((emp) => emp.id === id);

    if (index === -1) {
        return null;
    }

    const division = getDivisionById(data.divisionId);

    const updatedEmployee: Employee = {
        ...employees[index],
        image: data.image || employees[index].image,
        name: data.name,
        phone: data.phone,
        division: division || employees[index].division,
        position: data.position,
    };

    employees[index] = updatedEmployee;
    setStorageItem(STORAGE_KEYS.EMPLOYEES, employees);

    return updatedEmployee;
}

export function deleteEmployee(id: string): boolean {
    const employees = getAllEmployees();
    const filteredEmployees = employees.filter((emp) => emp.id !== id);

    if (filteredEmployees.length === employees.length) {
        return false;
    }

    setStorageItem(STORAGE_KEYS.EMPLOYEES, filteredEmployees);
    return true;
}
