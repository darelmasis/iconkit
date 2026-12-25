import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { BootIconLight as BootIconLightClassic, BootIconRegular as BootIconRegularClassic, BootIconSolid as BootIconSolidClassic, BootIconThin as BootIconThinClassic } from "../static/classic/b.js";
import { BootIconDefault as BootIconDefaultDuotone, BootIconLight as BootIconLightDuotone, BootIconRegular as BootIconRegularDuotone, BootIconThin as BootIconThinDuotone } from "../static/duotone/b.js";
import { BootIconLight as BootIconLightSharp, BootIconRegular as BootIconRegularSharp, BootIconSolid as BootIconSolidSharp, BootIconThin as BootIconThinSharp } from "../static/sharp/b.js";
import { BootIconLight as BootIconLightSharpDuotone, BootIconRegular as BootIconRegularSharpDuotone, BootIconSolid as BootIconSolidSharpDuotone, BootIconThin as BootIconThinSharpDuotone } from "../static/sharp-duotone/b.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": BootIconLightClassic,
    "regular": BootIconRegularClassic,
    "solid": BootIconSolidClassic,
    "thin": BootIconThinClassic,
  },
  "duotone": {
    "default": BootIconDefaultDuotone,
    "light": BootIconLightDuotone,
    "regular": BootIconRegularDuotone,
    "thin": BootIconThinDuotone,
  },
  "sharp": {
    "light": BootIconLightSharp,
    "regular": BootIconRegularSharp,
    "solid": BootIconSolidSharp,
    "thin": BootIconThinSharp,
  },
  "sharp-duotone": {
    "light": BootIconLightSharpDuotone,
    "regular": BootIconRegularSharpDuotone,
    "solid": BootIconSolidSharpDuotone,
    "thin": BootIconThinSharpDuotone,
  },
};

export const BootIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
