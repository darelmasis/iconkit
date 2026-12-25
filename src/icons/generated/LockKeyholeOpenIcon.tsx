import { forwardRef } from "react";
import type { ForwardRefExoticComponent } from "react";
import type { IconProps, IconStyle, StaticIconProps } from "../../core/icon.types.js";
import { LockKeyholeOpenIconLight as LockKeyholeOpenIconLightClassic, LockKeyholeOpenIconRegular as LockKeyholeOpenIconRegularClassic, LockKeyholeOpenIconSolid as LockKeyholeOpenIconSolidClassic, LockKeyholeOpenIconThin as LockKeyholeOpenIconThinClassic } from "../static/classic/l.js";
import { LockKeyholeOpenIconDefault as LockKeyholeOpenIconDefaultDuotone, LockKeyholeOpenIconLight as LockKeyholeOpenIconLightDuotone, LockKeyholeOpenIconRegular as LockKeyholeOpenIconRegularDuotone, LockKeyholeOpenIconThin as LockKeyholeOpenIconThinDuotone } from "../static/duotone/l.js";
import { LockKeyholeOpenIconLight as LockKeyholeOpenIconLightSharp, LockKeyholeOpenIconRegular as LockKeyholeOpenIconRegularSharp, LockKeyholeOpenIconSolid as LockKeyholeOpenIconSolidSharp, LockKeyholeOpenIconThin as LockKeyholeOpenIconThinSharp } from "../static/sharp/l.js";
import { LockKeyholeOpenIconLight as LockKeyholeOpenIconLightSharpDuotone, LockKeyholeOpenIconRegular as LockKeyholeOpenIconRegularSharpDuotone, LockKeyholeOpenIconSolid as LockKeyholeOpenIconSolidSharpDuotone, LockKeyholeOpenIconThin as LockKeyholeOpenIconThinSharpDuotone } from "../static/sharp-duotone/l.js";

type StaticIconComponent = ForwardRefExoticComponent<StaticIconProps>;

const sources: Partial<Record<IconStyle, Record<string, StaticIconComponent>>> = {
  "classic": {
    "light": LockKeyholeOpenIconLightClassic,
    "regular": LockKeyholeOpenIconRegularClassic,
    "solid": LockKeyholeOpenIconSolidClassic,
    "thin": LockKeyholeOpenIconThinClassic,
  },
  "duotone": {
    "default": LockKeyholeOpenIconDefaultDuotone,
    "light": LockKeyholeOpenIconLightDuotone,
    "regular": LockKeyholeOpenIconRegularDuotone,
    "thin": LockKeyholeOpenIconThinDuotone,
  },
  "sharp": {
    "light": LockKeyholeOpenIconLightSharp,
    "regular": LockKeyholeOpenIconRegularSharp,
    "solid": LockKeyholeOpenIconSolidSharp,
    "thin": LockKeyholeOpenIconThinSharp,
  },
  "sharp-duotone": {
    "light": LockKeyholeOpenIconLightSharpDuotone,
    "regular": LockKeyholeOpenIconRegularSharpDuotone,
    "solid": LockKeyholeOpenIconSolidSharpDuotone,
    "thin": LockKeyholeOpenIconThinSharpDuotone,
  },
};

export const LockKeyholeOpenIcon = /* @__PURE__ */ forwardRef<SVGSVGElement, IconProps>(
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
