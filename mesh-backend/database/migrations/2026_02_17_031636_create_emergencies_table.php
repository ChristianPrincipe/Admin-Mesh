<?php
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
{
    Schema::create('emergencies', function (Blueprint $table) {
        $table->id();
        $table->foreignId('node_id')->constrained();
        $table->string('user_name');
        $table->integer('user_age')->nullable();
        $table->string('user_blood_type')->nullable();
        $table->string('user_contact')->nullable();
        $table->decimal('location_lat', 10, 8);
        $table->decimal('location_lng', 11, 8);
        $table->text('message')->nullable();
        $table->enum('status', ['active', 'assigned', 'resolved'])->default('active');
        $table->foreignId('assigned_rescuer_id')->nullable()->constrained('rescuers');
        $table->timestamp('resolved_at')->nullable();
        $table->timestamps();
    });
}

    public function down()
    {
        Schema::dropIfExists('emergencies');
    }
};