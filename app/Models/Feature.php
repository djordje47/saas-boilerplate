<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Feature extends Model
{
    protected $fillable = [
        'name',
        'image',
        'active',
        'route_name',
        'description',
        'required_credits',
    ];

}
