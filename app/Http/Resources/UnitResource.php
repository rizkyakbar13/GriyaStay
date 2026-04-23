<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class UnitResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'room_number' => $this->room_number,
            'status' => $this->status,
            'room_type' => [
                'name' => $this->roomType?->name,
                'description' => $this->roomType?->description,
            ],
            // In a real app, we would fetch features from room_type attributes or meta
            'features' => ['AC', 'Wi-Fi', 'Private Bathroom', 'Smart TV'], 
            'occupant_name' => $this->occupant_name,
        ];
    }
}
