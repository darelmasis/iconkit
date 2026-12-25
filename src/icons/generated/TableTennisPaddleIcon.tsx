import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { TableTennisPaddleIconLight as TableTennisPaddleIconLightClassic, TableTennisPaddleIconRegular as TableTennisPaddleIconRegularClassic, TableTennisPaddleIconSolid as TableTennisPaddleIconSolidClassic, TableTennisPaddleIconThin as TableTennisPaddleIconThinClassic } from "../static/classic/t.js";
import { TableTennisPaddleIconDefault as TableTennisPaddleIconDefaultDuotone, TableTennisPaddleIconLight as TableTennisPaddleIconLightDuotone, TableTennisPaddleIconRegular as TableTennisPaddleIconRegularDuotone, TableTennisPaddleIconThin as TableTennisPaddleIconThinDuotone } from "../static/duotone/t.js";
import { TableTennisPaddleIconLight as TableTennisPaddleIconLightSharp, TableTennisPaddleIconRegular as TableTennisPaddleIconRegularSharp, TableTennisPaddleIconSolid as TableTennisPaddleIconSolidSharp, TableTennisPaddleIconThin as TableTennisPaddleIconThinSharp } from "../static/sharp/t.js";
import { TableTennisPaddleIconLight as TableTennisPaddleIconLightSharpDuotone, TableTennisPaddleIconRegular as TableTennisPaddleIconRegularSharpDuotone, TableTennisPaddleIconSolid as TableTennisPaddleIconSolidSharpDuotone, TableTennisPaddleIconThin as TableTennisPaddleIconThinSharpDuotone } from "../static/sharp-duotone/t.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": TableTennisPaddleIconLightClassic,
    "regular": TableTennisPaddleIconRegularClassic,
    "solid": TableTennisPaddleIconSolidClassic,
    "thin": TableTennisPaddleIconThinClassic,
  },
  "duotone": {
    "default": TableTennisPaddleIconDefaultDuotone,
    "light": TableTennisPaddleIconLightDuotone,
    "regular": TableTennisPaddleIconRegularDuotone,
    "thin": TableTennisPaddleIconThinDuotone,
  },
  "sharp": {
    "light": TableTennisPaddleIconLightSharp,
    "regular": TableTennisPaddleIconRegularSharp,
    "solid": TableTennisPaddleIconSolidSharp,
    "thin": TableTennisPaddleIconThinSharp,
  },
  "sharp-duotone": {
    "light": TableTennisPaddleIconLightSharpDuotone,
    "regular": TableTennisPaddleIconRegularSharpDuotone,
    "solid": TableTennisPaddleIconSolidSharpDuotone,
    "thin": TableTennisPaddleIconThinSharpDuotone,
  },
};

export const TableTennisPaddleIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
