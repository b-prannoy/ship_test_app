'use client';

import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  MapPin,
  Clock,
  Info,
  Package,
  Scale,
  Hash,
  User,
  Car,
  Calendar,
  Anchor,
  Map,
  Boxes,
  Activity,
} from 'lucide-react';
import { useUiStore } from '@/store';
import { useToast } from '@/hooks/useToast';
import { vehicleApi, cargoApi } from '@/services/api';
import { containerService } from '@/services/containerService';
import { vehicleService } from '@/services/vehicleService';
import { breakBulkService } from '@/services/breakBulkService';
import { AreaInfo, Container, Vehicle, BreakBulkItem } from '@/types';

export function InspectorPanel() {
  const {
    selectedContainer,
    selectedVehicle,
    selectedBreakBulk,
    selectedArea,
    containerDrawerOpen,
    cargoPanelOpen,
    vehicleDrawerOpen,
    areaDrawerOpen,
    closeAllPanels,
  } = useUiStore();

  const isOpen = containerDrawerOpen || cargoPanelOpen || vehicleDrawerOpen || areaDrawerOpen;
  const type = containerDrawerOpen
    ? 'container'
    : vehicleDrawerOpen
      ? 'vehicle'
      : cargoPanelOpen
        ? 'breakbulk'
        : areaDrawerOpen
          ? 'area'
          : null;

  let title = 'Inspector';
  if (selectedContainer) {
    title = 'Container Details';
  } else if (selectedVehicle) {
    title = 'Vehicle Details';
  } else if (selectedBreakBulk) {
    title = 'Cargo Details';
  } else if (selectedArea) {
    title = 'Area Details';
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAllPanels}
            className="absolute inset-0 bg-black/20 backdrop-blur-[2px] z-40"
          />

          <motion.aside
            initial={{ x: '100%', opacity: 0.8 }}
            animate={{ x: 0, opacity: 1 }}
            exit={{ x: '100%', opacity: 0.8 }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="absolute top-0 right-0 h-full w-80 bg-background/85 backdrop-blur-3xl border-l border-white/[0.06] shadow-[0_0_80px_rgba(0,0,0,0.6)] z-50 flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-white/[0.04]">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                  {type === 'container' && <Info size={14} className="text-primary" />}
                  {type === 'vehicle' && <Car size={14} className="text-primary" />}
                  {type === 'breakbulk' && <Package size={14} className="text-primary" />}
                  {type === 'area' && <Map size={14} className="text-primary" />}
                </div>
                <div>
                  <h2 className="text-sm font-bold text-white">{title}</h2>
                  <p className="text-[10px] text-muted-foreground uppercase tracking-widest">
                    Inspector
                  </p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={closeAllPanels}
                className="p-1.5 rounded-lg hover:bg-white/[0.06] text-muted-foreground hover:text-white transition-colors"
              >
                <X size={16} />
              </motion.button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-5 scrollbar-thin">
              {type === 'container' && selectedContainer && (
                <ContainerInspectorContent container={selectedContainer} />
              )}
              {type === 'vehicle' && selectedVehicle && (
                <VehicleInspectorContent vehicle={selectedVehicle} />
              )}
              {type === 'breakbulk' && selectedBreakBulk && (
                <BreakBulkInspectorContent item={selectedBreakBulk} />
              )}
              {type === 'area' && selectedArea && (
                <AreaInspector area={selectedArea} />
              )}
            </div>
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}

function ContainerInspectorContent({ container }: { container: Container }) {
  const statusColor = containerService.getStatusColor(container.status);

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-5"
    >
      <div>
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest">{container.code}</p>
        <p className="text-xs text-muted-foreground mt-0.5">{container.id}</p>
      </div>

      <InspectorSection title="Status">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border"
          style={{ borderColor: `${statusColor}40` }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: statusColor, boxShadow: `0 0 8px ${statusColor}80` }}
          />
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: statusColor }}>
            {containerService.getStatusLabel(container.status)}
          </span>
        </div>
      </InspectorSection>

      <InspectorSection title="Yard Position">
        <div className="bg-surface rounded-lg p-3 border border-white/[0.04]">
          <div className="flex items-start gap-3">
            <MapPin size={14} className="text-muted-foreground mt-0.5 shrink-0" />
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 w-full text-xs">
              {[
                ['Area', container.area],
                ['Row', container.row],
                ['Col', container.column],
                ['Tier', container.tier],
              ].map(([label, val]) => (
                <div key={label as string} className="flex justify-between border-b border-white/[0.04] pb-1">
                  <span className="text-[10px] uppercase tracking-wider text-muted-foreground font-semibold">{label}</span>
                  <span className="font-bold text-white">{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </InspectorSection>

      <InspectorSection title="Specifications">
        <div className="space-y-2.5 text-xs bg-surface rounded-lg p-3 border border-white/[0.04]">
          {[
            ['Owner', container.owner],
            ['Size & Type', `${container.size} ${container.type}`],
            ['Weight', `${container.weight}t`],
            ['Destination', container.destination],
          ].map(([label, val]) => (
            <div key={label as string} className="flex justify-between">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-bold text-white">{val}</span>
            </div>
          ))}
        </div>
      </InspectorSection>

      <div className="flex items-center justify-center gap-2 text-[10px] text-muted-foreground bg-surface p-2.5 rounded-lg border border-white/[0.02] uppercase tracking-widest">
        <Clock size={11} />
        Updated: {new Date(container.lastUpdated).toLocaleString()}
      </div>
    </motion.div>
  );
}

function VehicleInspectorContent({ vehicle }: { vehicle: Vehicle }) {
  const statusColor = vehicleService.getStatusColor(vehicle.status);
  const [isLoading, setIsLoading] = React.useState(false);
  const toast = useToast();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-5"
    >
      <div>
        <h3 className="text-base font-bold text-white">
          {vehicle.make} {vehicle.model}
        </h3>
        <p className="text-[10px] font-mono text-muted-foreground uppercase tracking-widest mt-1">{vehicle.vin}</p>
      </div>

      <InspectorSection title="Status">
        <div
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-surface border"
          style={{ borderColor: `${statusColor}40` }}
        >
          <div
            className="w-2 h-2 rounded-full"
            style={{ backgroundColor: statusColor, boxShadow: `0 0 8px ${statusColor}80` }}
          />
          <span className="text-xs font-bold uppercase tracking-wider" style={{ color: statusColor }}>
            {vehicleService.getStatusLabel(vehicle.status)}
          </span>
        </div>
      </InspectorSection>

      <InspectorSection title="Details">
        <div className="space-y-2.5 text-xs bg-surface rounded-lg p-3 border border-white/[0.04]">
          {[
            ['Type', vehicle.type],
            ['Year', vehicle.year],
            ['Color', vehicle.color],
            ['Slot', vehicle.slot],
            ['Owner', vehicle.owner],
          ].map(([label, val]) => (
            <div key={label as string} className="flex justify-between">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-bold text-white capitalize">{val}</span>
            </div>
          ))}
        </div>
      </InspectorSection>

      <InspectorSection title="Vessel">
        <div className="flex items-center gap-2 text-xs bg-surface rounded-lg p-3 border border-white/[0.04]">
          <Anchor size={14} className="text-muted-foreground" />
          <span className="font-bold text-white">{vehicle.vessel}</span>
        </div>
      </InspectorSection>

      <div className="flex items-center gap-2 text-[10px] text-muted-foreground bg-surface p-2.5 rounded-lg border border-white/[0.02] uppercase tracking-widest">
        <Calendar size={11} />
        Arrived: {new Date(vehicle.arrivalDate).toLocaleDateString()}
      </div>

      <div className="mt-2 pt-4 border-t border-white/[0.04]">
        <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest mb-3">Actions</p>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              setIsLoading(true);
              try {
                await vehicleApi.assign(vehicle.id, 'Vessel-X');
                toast.success('Assign Sent', 'Requesting assignment to Vessel-X');
              } catch (e) {
                toast.error('Failed to assign', (e as Error).message);
              } finally {
                setIsLoading(false);
              }
            }}
            disabled={isLoading || vehicle.status === 'OPERATING'}
            className="flex-1 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] text-white text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '...' : 'Assign'}
          </button>
          <button
            onClick={async () => {
              setIsLoading(true);
              try {
                await vehicleApi.release(vehicle.id);
                toast.success('Release Sent', 'Requesting vehicle release');
              } catch (e) {
                toast.error('Failed to release', (e as Error).message);
              } finally {
                setIsLoading(false);
              }
            }}
            disabled={isLoading || vehicle.status === 'AVAILABLE'}
            className="flex-1 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] text-white text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? '...' : 'Release'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function BreakBulkInspectorContent({ item }: { item: BreakBulkItem }) {
  const categoryColor = breakBulkService.getCategoryColor(item.category);
  const [isLoading, setIsLoading] = React.useState(false);
  const toast = useToast();

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-5"
    >
      <div>
        <div
          className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest mb-2 border"
          style={{
            backgroundColor: `${categoryColor}15`,
            borderColor: `${categoryColor}30`,
            color: categoryColor,
          }}
        >
          {item.category.replace('-', ' ')}
        </div>
        <h3 className="text-base font-bold text-white leading-tight">{item.description}</h3>
        <p className="text-[10px] font-mono text-muted-foreground mt-1 uppercase tracking-widest">{item.id}</p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="bg-surface p-3 rounded-xl border border-white/[0.04]">
          <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
            <Scale size={12} />
            <span className="text-[10px] font-semibold uppercase tracking-widest">Weight</span>
          </div>
          <p className="text-white font-bold text-lg">{item.weight}t</p>
        </div>
        <div className="bg-surface p-3 rounded-xl border border-white/[0.04]">
          <div className="flex items-center gap-1.5 text-muted-foreground mb-1">
            <Hash size={12} />
            <span className="text-[10px] font-semibold uppercase tracking-widest">Pieces</span>
          </div>
          <p className="text-white font-bold text-lg">{item.pieces}</p>
        </div>
      </div>

      <InspectorSection title="Dimensions (m)">
        <div className="flex justify-between text-xs bg-surface px-3 py-2 rounded-lg border border-white/[0.04]">
          <span className="text-muted-foreground">L: <span className="text-white font-bold">{item.dimensions.length}</span></span>
          <span className="text-muted-foreground/50">×</span>
          <span className="text-muted-foreground">W: <span className="text-white font-bold">{item.dimensions.width}</span></span>
          <span className="text-muted-foreground/50">×</span>
          <span className="text-muted-foreground">H: <span className="text-white font-bold">{item.dimensions.height}</span></span>
        </div>
      </InspectorSection>

      <div className="flex items-center justify-between text-xs text-muted-foreground border-t border-white/[0.04] pt-3">
        <div className="flex items-center gap-1.5">
          <User size={12} />
          <span>{item.owner}</span>
        </div>
        <span className="uppercase text-[10px] tracking-widest font-bold">
          Zone: <span className="text-white">{item.zone}</span>
        </span>
      </div>

      <div className="mt-2 pt-4 border-t border-white/[0.04]">
        <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest mb-3">Actions</p>
        <div className="flex gap-2">
          <button
            onClick={async () => {
              setIsLoading(true);
              try {
                const nextStatus = item.status === 'stored' ? 'loading' : 'cleared';
                await cargoApi.update(item.id, item.pieces, nextStatus);
                toast.success('Status Update Sent', `Requesting status: ${nextStatus}`);
              } catch (e) {
                toast.error('Failed to update status', (e as Error).message);
              } finally {
                setIsLoading(false);
              }
            }}
            disabled={isLoading}
            className="flex-1 bg-white/[0.06] hover:bg-white/[0.1] border border-white/[0.08] text-white text-xs font-semibold py-2 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Updating...' : 'Advance Status'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}

function AreaInspector({ area }: { area: AreaInfo }) {
  const percentFull = Math.round((area.occupancy / area.capacity) * 100);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      className="flex flex-col gap-5"
    >
      <div>
        <h2 className="text-xl font-bold text-white mb-1">{area.name}</h2>
        <p className="text-sm text-muted-foreground uppercase tracking-widest">{area.type} ZONE</p>
      </div>

      <div className="space-y-3">
        <div className="flex justify-between items-center bg-surface p-3 rounded-lg border border-white/[0.04]">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Boxes size={14} />
            <span className="text-xs uppercase tracking-wider font-semibold">Active Assets</span>
          </div>
          <span className="text-sm font-bold text-white">{area.activeAssets}</span>
        </div>
        
        <div className="flex justify-between items-center bg-surface p-3 rounded-lg border border-white/[0.04]">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Activity size={14} />
            <span className="text-xs uppercase tracking-wider font-semibold">Occupancy</span>
          </div>
          <span className="text-sm font-bold text-white">{area.occupancy} units</span>
        </div>
        
        <div className="flex justify-between items-center bg-surface p-3 rounded-lg border border-white/[0.04]">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Package size={14} />
            <span className="text-xs uppercase tracking-wider font-semibold">Capacity</span>
          </div>
          <span className="text-sm font-bold text-white">{area.capacity} max</span>
        </div>
      </div>

      <InspectorSection title="Utilization">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold text-white">{percentFull}% Full</span>
        </div>
        <div className="h-2 w-full bg-surface/50 rounded-full overflow-hidden border border-white/[0.04]">
          <div 
            className="h-full rounded-full transition-all duration-1000 ease-out" 
            style={{ width: `${percentFull}%`, backgroundColor: area.color }}
          />
        </div>
      </InspectorSection>
    </motion.div>
  );
}

function InspectorSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest mb-2">{title}</p>
      {children}
    </div>
  );
}
