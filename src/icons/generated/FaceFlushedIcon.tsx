import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { FaceFlushedIconLight as FaceFlushedIconLightClassic, FaceFlushedIconRegular as FaceFlushedIconRegularClassic, FaceFlushedIconSolid as FaceFlushedIconSolidClassic, FaceFlushedIconThin as FaceFlushedIconThinClassic } from "../static/classic/f.js";
import { FaceFlushedIconDefault as FaceFlushedIconDefaultDuotone, FaceFlushedIconLight as FaceFlushedIconLightDuotone, FaceFlushedIconRegular as FaceFlushedIconRegularDuotone, FaceFlushedIconThin as FaceFlushedIconThinDuotone } from "../static/duotone/f.js";
import { FaceFlushedIconLight as FaceFlushedIconLightSharp, FaceFlushedIconRegular as FaceFlushedIconRegularSharp, FaceFlushedIconSolid as FaceFlushedIconSolidSharp, FaceFlushedIconThin as FaceFlushedIconThinSharp } from "../static/sharp/f.js";
import { FaceFlushedIconLight as FaceFlushedIconLightSharpDuotone, FaceFlushedIconRegular as FaceFlushedIconRegularSharpDuotone, FaceFlushedIconSolid as FaceFlushedIconSolidSharpDuotone, FaceFlushedIconThin as FaceFlushedIconThinSharpDuotone } from "../static/sharp-duotone/f.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": FaceFlushedIconLightClassic,
    "regular": FaceFlushedIconRegularClassic,
    "solid": FaceFlushedIconSolidClassic,
    "thin": FaceFlushedIconThinClassic,
  },
  "duotone": {
    "default": FaceFlushedIconDefaultDuotone,
    "light": FaceFlushedIconLightDuotone,
    "regular": FaceFlushedIconRegularDuotone,
    "thin": FaceFlushedIconThinDuotone,
  },
  "sharp": {
    "light": FaceFlushedIconLightSharp,
    "regular": FaceFlushedIconRegularSharp,
    "solid": FaceFlushedIconSolidSharp,
    "thin": FaceFlushedIconThinSharp,
  },
  "sharp-duotone": {
    "light": FaceFlushedIconLightSharpDuotone,
    "regular": FaceFlushedIconRegularSharpDuotone,
    "solid": FaceFlushedIconSolidSharpDuotone,
    "thin": FaceFlushedIconThinSharpDuotone,
  },
};

export const FaceFlushedIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
