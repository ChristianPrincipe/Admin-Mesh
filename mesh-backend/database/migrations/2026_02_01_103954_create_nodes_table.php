<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
{
    Schema::create('nodes', function (Blueprint $table) {
        $table->id();
        $table->string('node_id')->unique();
        $table->enum('status', ['online', 'offline', 'emergency'])->default('offline');
        $table->integer('battery')->default(100);
        $table->decimal('location_lat', 10, 8)->nullable();
        $table->decimal('location_lng', 11, 8)->nullable();
        $table->boolean('has_distress_signal')->default(false);
        $table->timestamp('last_seen')->nullable();
        $table->timestamps();
    });
}

    public function down()
    {
        Schema::dropIfExists('nodes');
    }
};