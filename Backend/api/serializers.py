from rest_framework import serializers
from .models import *

class ProjectSerializers(serializers.ModelSerializer):
    class Meta:
        model= project
        fields= ('id','name','projectmanager', 'employees', 'start_date', 'end_date', 'comment', 'status')

class ProjectManagerSerializers(serializers.ModelSerializer):
    class Meta:
        model = ProjectManager
        fields= ('name', 'id')

class EmployeesSerializers(serializers.ModelSerializer):
    class Meta:
        model = Employees
        fields= ('name', 'id')