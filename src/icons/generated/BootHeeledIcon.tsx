import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BootHeeledIconLight as BootHeeledIconLightClassic, BootHeeledIconRegular as BootHeeledIconRegularClassic, BootHeeledIconSolid as BootHeeledIconSolidClassic, BootHeeledIconThin as BootHeeledIconThinClassic } from "../static/classic/b.js";
import { BootHeeledIconDefault as BootHeeledIconDefaultDuotone, BootHeeledIconLight as BootHeeledIconLightDuotone, BootHeeledIconRegular as BootHeeledIconRegularDuotone, BootHeeledIconThin as BootHeeledIconThinDuotone } from "../static/duotone/b.js";
import { BootHeeledIconLight as BootHeeledIconLightSharp, BootHeeledIconRegular as BootHeeledIconRegularSharp, BootHeeledIconSolid as BootHeeledIconSolidSharp, BootHeeledIconThin as BootHeeledIconThinSharp } from "../static/sharp/b.js";
import { BootHeeledIconLight as BootHeeledIconLightSharpDuotone, BootHeeledIconRegular as BootHeeledIconRegularSharpDuotone, BootHeeledIconSolid as BootHeeledIconSolidSharpDuotone, BootHeeledIconThin as BootHeeledIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BootHeeledIconLightClassic,
    "regular": BootHeeledIconRegularClassic,
    "solid": BootHeeledIconSolidClassic,
    "thin": BootHeeledIconThinClassic,
  },
  "duotone": {
    "default": BootHeeledIconDefaultDuotone,
    "light": BootHeeledIconLightDuotone,
    "regular": BootHeeledIconRegularDuotone,
    "thin": BootHeeledIconThinDuotone,
  },
  "sharp": {
    "light": BootHeeledIconLightSharp,
    "regular": BootHeeledIconRegularSharp,
    "solid": BootHeeledIconSolidSharp,
    "thin": BootHeeledIconThinSharp,
  },
  "sharp-duotone": {
    "light": BootHeeledIconLightSharpDuotone,
    "regular": BootHeeledIconRegularSharpDuotone,
    "solid": BootHeeledIconSolidSharpDuotone,
    "thin": BootHeeledIconThinSharpDuotone,
  },
};

export const BootHeeledIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
