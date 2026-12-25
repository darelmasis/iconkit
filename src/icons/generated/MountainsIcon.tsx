import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { MountainsIconLight as MountainsIconLightClassic, MountainsIconRegular as MountainsIconRegularClassic, MountainsIconSolid as MountainsIconSolidClassic, MountainsIconThin as MountainsIconThinClassic } from "../static/classic/m.js";
import { MountainsIconDefault as MountainsIconDefaultDuotone, MountainsIconLight as MountainsIconLightDuotone, MountainsIconRegular as MountainsIconRegularDuotone, MountainsIconThin as MountainsIconThinDuotone } from "../static/duotone/m.js";
import { MountainsIconLight as MountainsIconLightSharp, MountainsIconRegular as MountainsIconRegularSharp, MountainsIconSolid as MountainsIconSolidSharp, MountainsIconThin as MountainsIconThinSharp } from "../static/sharp/m.js";
import { MountainsIconLight as MountainsIconLightSharpDuotone, MountainsIconRegular as MountainsIconRegularSharpDuotone, MountainsIconSolid as MountainsIconSolidSharpDuotone, MountainsIconThin as MountainsIconThinSharpDuotone } from "../static/sharp-duotone/m.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": MountainsIconLightClassic,
    "regular": MountainsIconRegularClassic,
    "solid": MountainsIconSolidClassic,
    "thin": MountainsIconThinClassic,
  },
  "duotone": {
    "default": MountainsIconDefaultDuotone,
    "light": MountainsIconLightDuotone,
    "regular": MountainsIconRegularDuotone,
    "thin": MountainsIconThinDuotone,
  },
  "sharp": {
    "light": MountainsIconLightSharp,
    "regular": MountainsIconRegularSharp,
    "solid": MountainsIconSolidSharp,
    "thin": MountainsIconThinSharp,
  },
  "sharp-duotone": {
    "light": MountainsIconLightSharpDuotone,
    "regular": MountainsIconRegularSharpDuotone,
    "solid": MountainsIconSolidSharpDuotone,
    "thin": MountainsIconThinSharpDuotone,
  },
};

export const MountainsIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
