import { BusinessCanvas } from '../types/canvas';

const STORAGE_KEYS = {
  CANVASES: 'business-canvas-data',
  ACTIVE_CANVAS: 'business-canvas-active',
  APP_VERSION: 'business-canvas-version'
} as const;

const CURRENT_VERSION = '1.0.0';

export class StorageManager {
  static saveCanvases(canvases: BusinessCanvas[]): void {
    try {
      const data = {
        canvases,
        version: CURRENT_VERSION,
        savedAt: new Date().toISOString()
      };
      localStorage.setItem(STORAGE_KEYS.CANVASES, JSON.stringify(data));
    } catch (error) {
      console.warn('Failed to save canvases to localStorage:', error);
    }
  }

  static loadCanvases(): BusinessCanvas[] {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.CANVASES);
      if (!saved) return [];

      const data = JSON.parse(saved);
      
      // Version migration logic can be added here
      if (data.version !== CURRENT_VERSION) {
        console.log(`Migrating data from version ${data.version} to ${CURRENT_VERSION}`);
        // Add migration logic here if needed
      }

      return Array.isArray(data.canvases) ? data.canvases : [];
    } catch (error) {
      console.warn('Failed to load canvases from localStorage:', error);
      return [];
    }
  }

  static saveActiveCanvasId(canvasId: string | null): void {
    try {
      if (canvasId) {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_CANVAS, canvasId);
      } else {
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_CANVAS);
      }
    } catch (error) {
      console.warn('Failed to save active canvas ID:', error);
    }
  }

  static loadActiveCanvasId(): string | null {
    try {
      return localStorage.getItem(STORAGE_KEYS.ACTIVE_CANVAS);
    } catch (error) {
      console.warn('Failed to load active canvas ID:', error);
      return null;
    }
  }

  static clearAllData(): void {
    try {
      Object.values(STORAGE_KEYS).forEach(key => {
        localStorage.removeItem(key);
      });
    } catch (error) {
      console.warn('Failed to clear localStorage:', error);
    }
  }

  static exportData(): string {
    try {
      const canvases = this.loadCanvases();
      const exportData = {
        canvases,
        exportedAt: new Date().toISOString(),
        version: CURRENT_VERSION
      };
      return JSON.stringify(exportData, null, 2);
    } catch (error) {
      console.error('Failed to export data:', error);
      throw new Error('데이터 내보내기에 실패했습니다.');
    }
  }

  static importData(jsonData: string): BusinessCanvas[] {
    try {
      const data = JSON.parse(jsonData);
      
      if (!data.canvases || !Array.isArray(data.canvases)) {
        throw new Error('잘못된 데이터 형식입니다.');
      }

      return data.canvases;
    } catch (error) {
      console.error('Failed to import data:', error);
      throw new Error('데이터 가져오기에 실패했습니다.');
    }
  }

  static getStorageInfo() {
    try {
      const canvases = this.loadCanvases();
      const totalSize = new Blob([localStorage.getItem(STORAGE_KEYS.CANVASES) || '']).size;
      
      return {
        canvasCount: canvases.length,
        storageSize: totalSize,
        lastSaved: canvases.length > 0 ? Math.max(...canvases.map(c => new Date(c.updatedAt).getTime())) : null
      };
    } catch (error) {
      console.warn('Failed to get storage info:', error);
      return {
        canvasCount: 0,
        storageSize: 0,
        lastSaved: null
      };
    }
  }
}