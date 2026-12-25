import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableColumnsRemoveAfterIconLight as TableColumnsRemoveAfterIconLightClassic, TableColumnsRemoveAfterIconRegular as TableColumnsRemoveAfterIconRegularClassic, TableColumnsRemoveAfterIconSolid as TableColumnsRemoveAfterIconSolidClassic, TableColumnsRemoveAfterIconThin as TableColumnsRemoveAfterIconThinClassic } from "../static/classic/t.js";
import { TableColumnsRemoveAfterIconDefault as TableColumnsRemoveAfterIconDefaultDuotone, TableColumnsRemoveAfterIconLight as TableColumnsRemoveAfterIconLightDuotone, TableColumnsRemoveAfterIconRegular as TableColumnsRemoveAfterIconRegularDuotone, TableColumnsRemoveAfterIconThin as TableColumnsRemoveAfterIconThinDuotone } from "../static/duotone/t.js";
import { TableColumnsRemoveAfterIconLight as TableColumnsRemoveAfterIconLightSharp, TableColumnsRemoveAfterIconRegular as TableColumnsRemoveAfterIconRegularSharp, TableColumnsRemoveAfterIconSolid as TableColumnsRemoveAfterIconSolidSharp, TableColumnsRemoveAfterIconThin as TableColumnsRemoveAfterIconThinSharp } from "../static/sharp/t.js";
import { TableColumnsRemoveAfterIconLight as TableColumnsRemoveAfterIconLightSharpDuotone, TableColumnsRemoveAfterIconRegular as TableColumnsRemoveAfterIconRegularSharpDuotone, TableColumnsRemoveAfterIconSolid as TableColumnsRemoveAfterIconSolidSharpDuotone, TableColumnsRemoveAfterIconThin as TableColumnsRemoveAfterIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableColumnsRemoveAfterIconLightClassic,
    "regular": TableColumnsRemoveAfterIconRegularClassic,
    "solid": TableColumnsRemoveAfterIconSolidClassic,
    "thin": TableColumnsRemoveAfterIconThinClassic,
  },
  "duotone": {
    "default": TableColumnsRemoveAfterIconDefaultDuotone,
    "light": TableColumnsRemoveAfterIconLightDuotone,
    "regular": TableColumnsRemoveAfterIconRegularDuotone,
    "thin": TableColumnsRemoveAfterIconThinDuotone,
  },
  "sharp": {
    "light": TableColumnsRemoveAfterIconLightSharp,
    "regular": TableColumnsRemoveAfterIconRegularSharp,
    "solid": TableColumnsRemoveAfterIconSolidSharp,
    "thin": TableColumnsRemoveAfterIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableColumnsRemoveAfterIconLightSharpDuotone,
    "regular": TableColumnsRemoveAfterIconRegularSharpDuotone,
    "solid": TableColumnsRemoveAfterIconSolidSharpDuotone,
    "thin": TableColumnsRemoveAfterIconThinSharpDuotone,
  },
};

export const TableColumnsRemoveAfterIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
