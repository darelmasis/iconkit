import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { RemoteIconLight as RemoteIconLightClassic, RemoteIconRegular as RemoteIconRegularClassic, RemoteIconSolid as RemoteIconSolidClassic, RemoteIconThin as RemoteIconThinClassic } from "../static/classic/r.js";
import { RemoteIconDefault as RemoteIconDefaultDuotone, RemoteIconLight as RemoteIconLightDuotone, RemoteIconRegular as RemoteIconRegularDuotone, RemoteIconThin as RemoteIconThinDuotone } from "../static/duotone/r.js";
import { RemoteIconLight as RemoteIconLightSharp, RemoteIconRegular as RemoteIconRegularSharp, RemoteIconSolid as RemoteIconSolidSharp, RemoteIconThin as RemoteIconThinSharp } from "../static/sharp/r.js";
import { RemoteIconLight as RemoteIconLightSharpDuotone, RemoteIconRegular as RemoteIconRegularSharpDuotone, RemoteIconSolid as RemoteIconSolidSharpDuotone, RemoteIconThin as RemoteIconThinSharpDuotone } from "../static/sharp-duotone/r.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": RemoteIconLightClassic,
    "regular": RemoteIconRegularClassic,
    "solid": RemoteIconSolidClassic,
    "thin": RemoteIconThinClassic,
  },
  "duotone": {
    "default": RemoteIconDefaultDuotone,
    "light": RemoteIconLightDuotone,
    "regular": RemoteIconRegularDuotone,
    "thin": RemoteIconThinDuotone,
  },
  "sharp": {
    "light": RemoteIconLightSharp,
    "regular": RemoteIconRegularSharp,
    "solid": RemoteIconSolidSharp,
    "thin": RemoteIconThinSharp,
  },
  "sharp-duotone": {
    "light": RemoteIconLightSharpDuotone,
    "regular": RemoteIconRegularSharpDuotone,
    "solid": RemoteIconSolidSharpDuotone,
    "thin": RemoteIconThinSharpDuotone,
  },
};

export const RemoteIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
