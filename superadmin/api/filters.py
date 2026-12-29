from django_filters import rest_framework as filters

from subject.models import Subject

class SortingMixin:
    title_field = None
    price_field = None
    a_to_z = filters.BooleanFilter(method="filter_a_to_z")
    z_to_a = filters.BooleanFilter(method="filter_z_to_a")
    high_to_low = filters.BooleanFilter(method="filter_high_to_low")
    low_to_high = filters.BooleanFilter(method="filter_low_to_high")

    @property
    def qs(self):
        query = super().qs
        if self.request.GET.get("a_to_z"):
            query = query.order_by(self.title_field)
        if self.request.GET.get("z_to_a"):
            query = query.order_by("-" + self.title_field)
        if self.request.GET.get("high_to_low"):
            query = query.order_by("-" + self.price_field)
        if self.request.GET.get("low_to_high"):
            query = query.order_by(self.price_field)
        return query


class SubjectFilter(SortingMixin, filters.FilterSet):
    title_field = "name"

    category = filters.ModelMultipleChoiceFilter(
        field_name="id",
        to_field_name="id",
        queryset=Subject.objects.all(),
    )    
    name = filters.CharFilter(field_name="name", lookup_expr="icontains")    
    creator = filters.CharFilter(field_name="creator", lookup_expr="icontains")    
    description = filters.CharFilter(field_name="description", lookup_expr="icontains")

    class Meta:
        model = Subject
        fields = [
            "name",
            "creator",
            "category",
            "tags",
        ]