import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableColumnsRemoveBeforeIconLight as TableColumnsRemoveBeforeIconLightClassic, TableColumnsRemoveBeforeIconRegular as TableColumnsRemoveBeforeIconRegularClassic, TableColumnsRemoveBeforeIconSolid as TableColumnsRemoveBeforeIconSolidClassic, TableColumnsRemoveBeforeIconThin as TableColumnsRemoveBeforeIconThinClassic } from "../static/classic/t.js";
import { TableColumnsRemoveBeforeIconDefault as TableColumnsRemoveBeforeIconDefaultDuotone, TableColumnsRemoveBeforeIconLight as TableColumnsRemoveBeforeIconLightDuotone, TableColumnsRemoveBeforeIconRegular as TableColumnsRemoveBeforeIconRegularDuotone, TableColumnsRemoveBeforeIconThin as TableColumnsRemoveBeforeIconThinDuotone } from "../static/duotone/t.js";
import { TableColumnsRemoveBeforeIconLight as TableColumnsRemoveBeforeIconLightSharp, TableColumnsRemoveBeforeIconRegular as TableColumnsRemoveBeforeIconRegularSharp, TableColumnsRemoveBeforeIconSolid as TableColumnsRemoveBeforeIconSolidSharp, TableColumnsRemoveBeforeIconThin as TableColumnsRemoveBeforeIconThinSharp } from "../static/sharp/t.js";
import { TableColumnsRemoveBeforeIconLight as TableColumnsRemoveBeforeIconLightSharpDuotone, TableColumnsRemoveBeforeIconRegular as TableColumnsRemoveBeforeIconRegularSharpDuotone, TableColumnsRemoveBeforeIconSolid as TableColumnsRemoveBeforeIconSolidSharpDuotone, TableColumnsRemoveBeforeIconThin as TableColumnsRemoveBeforeIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableColumnsRemoveBeforeIconLightClassic,
    "regular": TableColumnsRemoveBeforeIconRegularClassic,
    "solid": TableColumnsRemoveBeforeIconSolidClassic,
    "thin": TableColumnsRemoveBeforeIconThinClassic,
  },
  "duotone": {
    "default": TableColumnsRemoveBeforeIconDefaultDuotone,
    "light": TableColumnsRemoveBeforeIconLightDuotone,
    "regular": TableColumnsRemoveBeforeIconRegularDuotone,
    "thin": TableColumnsRemoveBeforeIconThinDuotone,
  },
  "sharp": {
    "light": TableColumnsRemoveBeforeIconLightSharp,
    "regular": TableColumnsRemoveBeforeIconRegularSharp,
    "solid": TableColumnsRemoveBeforeIconSolidSharp,
    "thin": TableColumnsRemoveBeforeIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableColumnsRemoveBeforeIconLightSharpDuotone,
    "regular": TableColumnsRemoveBeforeIconRegularSharpDuotone,
    "solid": TableColumnsRemoveBeforeIconSolidSharpDuotone,
    "thin": TableColumnsRemoveBeforeIconThinSharpDuotone,
  },
};

export const TableColumnsRemoveBeforeIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
  ({ iconStyle = "classic", variant, ...props }, ref) => {
    const requestedStyle = Object.prototype.hasOwnProperty.call(sources, iconStyle)
      ? sources[iconStyle]
      : undefined;
    const selectedStyle = requestedStyle ?? sources["classic"];
    if (!selectedStyle) return null;
    const Icon = variant && Object.prototype.hasOwnProperty.call(selectedStyle, variant)
      ? selectedStyle[variant]
      : selectedStyle.regular
        ?? selectedStyle.default
        ?? Object.values(selectedStyle)[0];
    return Icon ? <Icon {...props} ref={ref} /> : null;
  },
);
