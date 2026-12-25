import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { SneakerRunningIconLight as SneakerRunningIconLightClassic, SneakerRunningIconRegular as SneakerRunningIconRegularClassic, SneakerRunningIconSolid as SneakerRunningIconSolidClassic, SneakerRunningIconThin as SneakerRunningIconThinClassic } from "../static/classic/s.js";
import { SneakerRunningIconDefault as SneakerRunningIconDefaultDuotone, SneakerRunningIconLight as SneakerRunningIconLightDuotone, SneakerRunningIconRegular as SneakerRunningIconRegularDuotone, SneakerRunningIconThin as SneakerRunningIconThinDuotone } from "../static/duotone/s.js";
import { SneakerRunningIconLight as SneakerRunningIconLightSharp, SneakerRunningIconRegular as SneakerRunningIconRegularSharp, SneakerRunningIconSolid as SneakerRunningIconSolidSharp, SneakerRunningIconThin as SneakerRunningIconThinSharp } from "../static/sharp/s.js";
import { SneakerRunningIconLight as SneakerRunningIconLightSharpDuotone, SneakerRunningIconRegular as SneakerRunningIconRegularSharpDuotone, SneakerRunningIconSolid as SneakerRunningIconSolidSharpDuotone, SneakerRunningIconThin as SneakerRunningIconThinSharpDuotone } from "../static/sharp-duotone/s.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": SneakerRunningIconLightClassic,
    "regular": SneakerRunningIconRegularClassic,
    "solid": SneakerRunningIconSolidClassic,
    "thin": SneakerRunningIconThinClassic,
  },
  "duotone": {
    "default": SneakerRunningIconDefaultDuotone,
    "light": SneakerRunningIconLightDuotone,
    "regular": SneakerRunningIconRegularDuotone,
    "thin": SneakerRunningIconThinDuotone,
  },
  "sharp": {
    "light": SneakerRunningIconLightSharp,
    "regular": SneakerRunningIconRegularSharp,
    "solid": SneakerRunningIconSolidSharp,
    "thin": SneakerRunningIconThinSharp,
  },
  "sharp-duotone": {
    "light": SneakerRunningIconLightSharpDuotone,
    "regular": SneakerRunningIconRegularSharpDuotone,
    "solid": SneakerRunningIconSolidSharpDuotone,
    "thin": SneakerRunningIconThinSharpDuotone,
  },
};

export const SneakerRunningIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
